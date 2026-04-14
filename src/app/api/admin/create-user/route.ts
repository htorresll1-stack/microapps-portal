import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        const { firstName, lastName, email, password, planId } = await req.json();

        const supabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SECRET_KEY!
        );

        const { data, error } = await supabase.auth.admin.createUser({
            email,
            password,
            email_confirm: true,
            user_metadata: { first_name: firstName, last_name: lastName },
        });

        if (error) throw new Error(error.message);

        const newUserId = data.user.id;

        if (planId) {
            await supabase
                .from('users')
                .update({
                    plan_id: planId,
                    plan_assigned_at: new Date().toISOString(),
                    plan_source: 'manual',
                })
                .eq('id', newUserId);
        }

        return NextResponse.json({ success: true });
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Error desconocido';
        return NextResponse.json({ message }, { status: 500 });
    }
}