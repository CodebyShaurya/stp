import type { Metadata } from "next";
import { Cpu, CheckCircle2, Radio, Activity } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, IconTile } from "@/components/ui/Card";
import { SensorsTable } from "@/components/sensors/SensorsTable";

export const metadata: Metadata = {
  title: "Sensors & 15-Min Moving Averages",
  description: "Real-time sensor telemetry, equipment health, and 15-minute moving average telemetry streams.",
};

const summaryCards = [
  { title: "Active Sensor Probes", value: "1,248", icon: Cpu, color: "bg-sky-50 text-sky-600", subtitle: "97.5% online / 1,280 total" },
  { title: "15-Min Moving Avg Rate", value: "98.4%", icon: Radio, color: "bg-indigo-50 text-indigo-600", subtitle: "Nominal operational band" },
  { title: "15m Parameter Deviations", value: "4", icon: Activity, color: "bg-amber-50 text-amber-700", subtitle: "DO & TSS threshold drifts" },
  { title: "Telemetry Heartbeat Sync", value: "15s Ping", icon: CheckCircle2, color: "bg-emerald-50 text-emerald-600", subtitle: "Edge MQTT broker nominal" },
];

export default function SensorsPage() {
  return (
    <>
      <Header
        title="Sensors & Equipment (15-Minute Moving Averages)"
        subtitle="Site engineer supervisory telemetry: Real-time sensor probing with rolling 15-minute time window averages."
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
