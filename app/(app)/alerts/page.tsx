import type { Metadata } from "next";
import { Bell, AlertTriangle, AlertOctagon, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, IconTile } from "@/components/ui/Card";
import { AlertsTable } from "@/components/alerts/AlertsTable";
import { alertSummaryCounts } from "@/data/alerts";

export const metadata: Metadata = {
  title: "Alerts & Notifications",
  description: "Track, acknowledge, and resolve alerts across all plant locations.",
};

export default function AlertsPage() {
  const summaryCards = [
    { title: "Total Alerts", value: String(alertSummaryCounts.total), icon: Bell, color: "bg-sky-50 text-sky-600", subtitle: "Recorded today" },
    { title: "Critical Alerts", value: String(alertSummaryCounts.critical), icon: AlertOctagon, color: "bg-rose-50 text-rose-600", subtitle: "Immediate action required" },
    { title: "Warning Alerts", value: String(alertSummaryCounts.warning), icon: AlertTriangle, color: "bg-amber-50 text-amber-700", subtitle: "Parameter threshold drifts" },
    { title: "Resolved Today", value: String(alertSummaryCounts.resolvedToday), icon: CheckCircle2, color: "bg-emerald-50 text-emerald-600", subtitle: "Successfully closed" },
  ];

  return (
    <>
      <Header
        title="Alerts & Notifications"
        subtitle="Track, acknowledge, and resolve alerts across all sewage treatment plants."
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

        <AlertsTable />
      </main>
    </>
  );
}
