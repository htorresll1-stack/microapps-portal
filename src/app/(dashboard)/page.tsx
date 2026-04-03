"use client";

import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { DashboardCharts } from "@/components/dashboard/DashboardCharts";
import { ActivityTimeline } from "@/components/dashboard/ActivityTimeline";
import { QuickActions } from "@/components/dashboard/QuickActions";

export default function DashboardPage() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-1000">
      {/* Header with Greeting & Date */}
      <DashboardHeader />

      {/* Key Performance Indicators */}
      <DashboardStats />

      {/* Main Content Grid: Charts & Complex Components */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
           <DashboardCharts />
           
           {/* Detailed Data Row Example (Placeholder for future scale) */}
           <div className="h-4 bg-linear-to-r from-primary/5 to-transparent rounded-full blur-sm" />
        </div>

        <div className="xl:col-span-1 space-y-8">
          <QuickActions />
          <ActivityTimeline />
        </div>
      </div>
    </div>
  );
}
