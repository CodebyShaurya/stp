import type { Metadata } from "next";
import { Router, CheckCircle2, AlertOctagon, Activity } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, IconTile } from "@/components/ui/Card";
import { GatewaysTable } from "@/components/gateways/GatewaysTable";
import { gateways } from "@/data/gateways";

export const metadata: Metadata = {
  title: "Gateway Management",
  description: "Monitor and configure IoT gateways connecting plant sensors to the cloud.",
};

const onlineCount = gateways.filter((g) => g.status === "Online").length;
const offlineCount = gateways.filter((g) => g.status === "Offline").length;
const avgUptime = (
  gateways.reduce((acc, g) => acc + g.uptime, 0) / gateways.length
).toFixed(1);

const summaryCards = [
  { title: "Total Gateways", value: String(gateways.length), icon: Router, color: "bg-sky-50 text-sky-600", subtitle: "Edge IoT units deployed" },
  { title: "Gateways Online", value: String(onlineCount), icon: CheckCircle2, color: "bg-emerald-50 text-emerald-600", subtitle: "Active MQTT telemetry streams" },
  { title: "Gateways Offline", value: String(offlineCount), icon: AlertOctagon, color: "bg-rose-50 text-rose-600", subtitle: "Network or power issue" },
  { title: "Avg Network Uptime", value: `${avgUptime}%`, icon: Activity, color: "bg-indigo-50 text-indigo-600", subtitle: "Past 30 rolling days" },
];

export default function GatewaysPage() {
  return (
    <>
      <Header
        title="Gateway Management"
        subtitle="Monitor and configure edge IoT gateways connecting field sensors to the central telemetry bus."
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

        <GatewaysTable gateways={gateways} />
      </main>
    </>
  );
}
