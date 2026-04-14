import { createClient } from '@supabase/supabase-js';
import { createClient as createServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import AdminUsersClient from '@/components/admin/AdminUsersClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AdminPage() {
    const serverSupabase = await createServerClient();
    const { data: { user } } = await serverSupabase.auth.getUser();
    if (!user) redirect('/login');

    const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SECRET_KEY!
    );

    const { data: users } = await supabase
        .from('users')
        .select('*, plans(name_en, name_es, slug)')
        .order('created_at', { ascending: false });

    const { data: plans } = await supabase
        .from('plans')
        .select('id, name_en, name_es, slug')
        .eq('is_active', true)
        .order('sort_order');

    return (
        <AdminUsersClient users={users ?? []} plans={plans ?? []} />
    );
}
