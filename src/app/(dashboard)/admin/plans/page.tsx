import { createClient } from '@supabase/supabase-js';
import { createClient as createServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import AdminPlansClient from '@/components/admin/AdminPlansClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminPlansPage() {
    const serverSupabase = await createServerClient();
    const { data: { user } } = await serverSupabase.auth.getUser();
    if (!user) redirect('/login');

    const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SECRET_KEY!
    );

    const { data: plans } = await supabase
        .from('plans')
        .select('*, plan_apps(micro_apps(id, name_en, name_es, icon, slug))')
        .order('sort_order');

    const { data: allApps } = await supabase
        .from('micro_apps')
        .select('id, slug, name_en, name_es, icon');

    const { data: userCounts } = await supabase
        .from('users')
        .select('plan_id');

    const countMap: Record<string, number> = {};
    userCounts?.forEach(u => {
        if (u.plan_id) countMap[u.plan_id] = (countMap[u.plan_id] ?? 0) + 1;
    });

    return (
        <AdminPlansClient
            plans={plans ?? []}
            allApps={allApps ?? []}
            userCountMap={countMap}
        />
    );
}