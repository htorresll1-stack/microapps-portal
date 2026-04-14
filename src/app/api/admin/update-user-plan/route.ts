import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        const { userId, planId } = await req.json();

        const supabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SECRET_KEY!
        );

        if (planId) {
            await supabase
                .from('users')
                .update({
                    plan_id: planId,
                    plan_assigned_at: new Date().toISOString(),
                    plan_source: 'manual',
                })
                .eq('id', userId);
        } else {
            await supabase
                .from('users')
                .update({
                    plan_id: null,
                    plan_assigned_at: null,
                    plan_source: null,
                })
                .eq('id', userId);
        }

        return NextResponse.json({ success: true });
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Error desconocido';
        return NextResponse.json({ message }, { status: 500 });
    }
}