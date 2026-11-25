import type { Metadata } from "next";
import { Activity, Gauge, MapPin, TriangleAlert } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { STPOverviewCard } from "@/components/dashboard/STPOverviewCard";
import { PlantHealthCard } from "@/components/dashboard/PlantHealthCard";
import { AlertList } from "@/components/dashboard/AlertList";
import { SensorReadingCard } from "@/components/dashboard/SensorReadingCard";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { currentUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Plant network status, sensor readings, active alerts and performance trends across all your sewage treatment plants.",
};

export default function DashboardPage() {
  return (
    <>
      <Header title={`Good Morning, ${currentUser.name}`} subtitle="Here's your plant monitoring overview." />
      <main className="space-y-4 px-3.5 pb-9 sm:px-7">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard title="Total STP Locations" value="24" subtitle="Registered treatment plants" icon={MapPin} trend={{ text: "+2 this quarter", direction: "up" }} />
          <MetricCard title="Active Sensors" value="1,248" suffix="/ 1,280" subtitle="Sensors currently reporting data" icon={Activity}
            trend={{ text: "97.5% online", direction: "up" }}
            footer={<div className="h-1.5 rounded-full bg-slate-100"><div className="h-1.5 w-[97.5%] rounded-full bg-brand" /></div>} />
          <MetricCard title="Active Alerts" value="12" subtitle="3 critical, 5 warning, 4 informational" icon={TriangleAlert}
            trend={{ text: "3 critical", direction: "up", good: false }}
            footer={<div className="flex h-1.5 gap-1 overflow-hidden rounded-full"><span className="flex-[3] bg-red-500" /><span className="flex-[5] bg-amber-400" /><span className="flex-[4] bg-sky-400" /></div>} />
          <MetricCard title="Plant Operational Status" value="96.5%" subtitle="Overall operational availability" icon={Gauge} trend={{ text: "+0.8 pts", direction: "up" }} />
        </div>
        <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
          <STPOverviewCard />
          <PlantHealthCard />
        </div>
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          <AlertList />
          <SensorReadingCard />
          <PerformanceChart />
        </div>
      </main>
    </>
  );
}
