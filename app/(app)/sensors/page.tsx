import type { Metadata } from "next";
import { Cpu, CheckCircle2, AlertOctagon, Wrench } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, IconTile } from "@/components/ui/Card";
import { SensorsTable } from "@/components/sensors/SensorsTable";

export const metadata: Metadata = {
  title: "Sensors & Equipment",
  description: "Real-time sensor status, equipment health, and device management across all STP sites.",
};

const summaryCards = [
  { title: "Total Sensors", value: "1,280", icon: Cpu, color: "bg-sky-50 text-sky-600", subtitle: "DO, pH, Turbidity, Flow, TSS" },
  { title: "Sensors Online", value: "1,248", icon: CheckCircle2, color: "bg-emerald-50 text-emerald-600", subtitle: "97.5% availability rate" },
  { title: "Sensors Offline", value: "32", icon: AlertOctagon, color: "bg-rose-50 text-rose-600", subtitle: "Telemetry sync pending" },
  { title: "Equipment Units", value: "186", icon: Wrench, color: "bg-amber-50 text-amber-700", subtitle: "Blowers, pumps, clarifiers" },
];

export default function SensorsPage() {
  return (
    <>
      <Header
        title="Sensors & Equipment"
        subtitle="Real-time sensor status, equipment health, and device telemetry."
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

        <SensorsTable />
      </main>
    </>
  );
}
