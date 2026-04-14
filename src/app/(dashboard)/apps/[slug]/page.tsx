import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getUserAccessibleApps } from '@/lib/access';
import { MicroAppRunner } from '@/components/dashboard/MicroAppRunner';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface PageProps {
    params: Promise<{ slug: string }>;
}

export default async function AppPage({ params }: PageProps) {
    const { slug } = await params;
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect('/login');

    const accessibleSlugs = await getUserAccessibleApps(user.id);
    if (!accessibleSlugs.includes(slug)) {
        redirect('/plans');
    }

    return (
        <div className="h-full w-full">
            <MicroAppRunner appSlug={slug} />
        </div>
    );
}
