import { createClient } from '@supabase/supabase-js';
import { createClient as createServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { getUserAccessibleApps } from '@/lib/access';
import UserDetailClient from '@/components/admin/UserDetailClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function UserDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const serverSupabase = await createServerClient();
    const { data: { user: authUser } } = await serverSupabase.auth.getUser();
    if (!authUser) redirect('/login');

    const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SECRET_KEY!
    );

    const { data: userData } = await supabase
        .from('users')
        .select('id, name_en, name_es, name_es, price_monthly, slug')
        .eq('id', id)
        .single();

    if (!userData) redirect('/admin');

    const { data: plans } = await supabase
        .from('plans')
        .select('id, name_en, name_es, price_monthly, slug')
        .eq('is_active', true)
        .order('sort_order');

    const { data: rawExecutions } = await supabase
        .from('app_executions')
        .select('id, status, created_at, app_slug')
        .eq('user_id', id)
        .order('created_at', { ascending: false })
        .limit(10);

    const accessibleSlugs = await getUserAccessibleApps(id);

    const { data: allApps } = await supabase
        .from('micro_apps')
        .select('id, slug, name_en, name_es, icon');

    return (
        <UserDetailClient
            userData={userData}
            plans={plans ?? []}
            executions={rawExecutions ?? []}
            accessibleSlugs={accessibleSlugs}
            allApps={allApps ?? []}
        />
    );
}