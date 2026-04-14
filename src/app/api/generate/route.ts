import { NextRequest, NextResponse } from "next/server";
import { after } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { buildPrompt } from "@/lib/prompts";
import { callGemini } from "@/lib/gemini";

interface GenerateRequestBody {
    appSlug: string;
    inputs: Record<string, string>;
}

interface MicroAppRow {
    id: string;
    prompt_template: string;
}

async function processAppRequest(executionId: string, appSlug: string, inputs: Record<string, string>): Promise<void> {
    const admin = createAdminClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!);
    try {
        await admin.from("app_executions").update({ status: "processing" }).eq("id", executionId);
        const { data: appData, error: appError } = await admin.from("micro_apps").select("id, prompt_template").eq("slug", appSlug).single();
        if (appError || !appData) throw new Error(`App not found for slug: ${appSlug}`);
        const app = appData as MicroAppRow;
        const prompt = buildPrompt(app.prompt_template, inputs);
        const { data: verseData } = await admin.from("bible_verses").select("verse, reference").limit(10);
        let verseText = "";
        if (verseData && verseData.length > 0) {
            const random = verseData[Math.floor(Math.random() * verseData.length)];
            verseText = "\n\n---\n*\"" + random.verse + "\" — " + random.reference + "*\n\n> Que este trabajo no solo abra puertas academicas, sino tambien las del conocimiento mas profundo. Con Gracia para tu camino.*";
        }
        const markdown = await callGemini(prompt) + verseText;
        await admin.from("app_executions").update({ status: "completed", result: { markdown }, completed_at: new Date().toISOString() }).eq("id", executionId);
    } catch (processingError: unknown) {
        try {
            const errorMessage = processingError instanceof Error ? processingError.message : "Unknown error";
            await admin.from("app_executions").update({
                status: "failed",
                result: { error: errorMessage },
                completed_at: new Date().toISOString()
            }).eq("id", executionId);
        } catch {
            // silently fail
        }
    }
}

export async function POST(request: NextRequest) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body: GenerateRequestBody = await request.json();
    const { appSlug, inputs } = body;

    const { data: execution } = await supabase
        .from("app_executions")
        .insert({ app_slug: appSlug, user_id: user.id, inputs, status: "pending" })
        .select()
        .single();

    if (!execution) return NextResponse.json({ error: "Failed to create execution" }, { status: 500 });

    after(async () => {
        await processAppRequest(execution.id, appSlug, inputs);
    });

    return NextResponse.json({ executionId: execution.id });
}