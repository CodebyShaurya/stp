import type { Metadata } from "next";
import { Wrench, Clock, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, IconTile } from "@/components/ui/Card";
import { MaintenanceTable } from "@/components/maintenance/MaintenanceTable";
import { maintenanceSummary } from "@/data/maintenance";

export const metadata: Metadata = {
  title: "Maintenance",
  description: "Schedule, track, and manage preventive and corrective maintenance across all STP sites.",
};

const summaryCards = [
  { title: "Scheduled Tasks", value: String(maintenanceSummary.scheduled), icon: Clock, color: "bg-sky-50 text-sky-600", subtitle: "Upcoming routine maintenance" },
  { title: "In Progress", value: String(maintenanceSummary.inProgress), icon: Wrench, color: "bg-indigo-50 text-indigo-600", subtitle: "Currently active on-site" },
  { title: "Overdue Tasks", value: String(maintenanceSummary.overdue), icon: AlertTriangle, color: "bg-rose-50 text-rose-600", subtitle: "Requires immediate attention" },
  { title: "Completed This Month", value: String(maintenanceSummary.completedThisMonth), icon: CheckCircle2, color: "bg-emerald-50 text-emerald-600", subtitle: "Total PM and CM tickets closed" },
];

export default function MaintenancePage() {
  return (
    <>
      <Header
        title="Maintenance Management"
        subtitle="Schedule, track, and manage preventive and corrective maintenance across all plant locations."
      />
      <main className="space-y-4 px-3.5 pb-9 sm:px-7">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((c) => (
            <Card key={c.title} className="flex items-center gap-3.5">
              <IconTile icon={c.icon} className={c.color} />
              <div>
                <p className="text-xs text-slate-500">{c.title}</p>
                <p className="text-2xl font-semibold tracking-tight text-ink">{c.value}</p>
                <p className="text-[11px] text-slate-400">{c.subtitle}</p>
              </div>
            </Card>
          ))}
        </div>

        <MaintenanceTable />
      </main>
    </>
  );
}
