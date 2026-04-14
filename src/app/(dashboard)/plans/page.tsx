import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import PlansClient from '@/components/plans/PlansClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function PlansPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect('/login');

    const { data: currentUser } = await supabase
        .from('users')
        .select('plan_id')
        .eq('id', user.id)
        .single();

    const { data: plans } = await supabase
        .from('plans')
        .select('*, plan_apps(micro_apps(name_en, name_es, icon))')
        .eq('is_active', true)
        .order('sort_order');

    return (
        <PlansClient plans={plans ?? []} currentPlanId={currentUser?.plan_id ?? null} />
    );
}
