import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getUserAccessibleApps } from '@/lib/access';
import AppsGrid from '@/components/apps/AppsGrid';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function AppsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const [accessibleSlugs, { data: apps }] = await Promise.all([
    getUserAccessibleApps(user.id),
    supabase.from('micro_apps').select('*').order('created_at', { ascending: true })
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">
          Mis Aplicaciones
        </h1>
        <p className="text-white/50 mt-1">
          Explora las herramientas de IA disponibles en tu plan
        </p>
      </div>
      <AppsGrid apps={apps ?? []} accessibleSlugs={accessibleSlugs} />
    </div>
  );
}