import type { Metadata } from "next";
import { MapPin, Router, AlertTriangle, Activity } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, IconTile } from "@/components/ui/Card";
import { LocationsTable } from "@/components/locations/LocationsTable";
import { plants, statusCounts } from "@/data/plants";

export const metadata: Metadata = {
  title: "STP Locations & Gateways",
  description: "Unified monitoring of sewage treatment plants and linked edge IoT gateways.",
};

export default function LocationsPage() {
  const total = plants.length;
  const attention = statusCounts.warning + statusCounts.critical;

  const summaryCards = [
    { title: "STP Locations", value: String(total), icon: MapPin, color: "bg-sky-50 text-sky-600", subtitle: "24 Plants across 5 NCR regions" },
    { title: "Linked IoT Gateways", value: "36", icon: Router, color: "bg-indigo-50 text-indigo-600", subtitle: "33 Online • 3 Offline" },
    { title: "Sites Needing Attention", value: String(attention), icon: AlertTriangle, color: "bg-amber-50 text-amber-700", subtitle: "Process or gateway drift" },
    { title: "Network Telemetry Uptime", value: "99.2%", icon: Activity, color: "bg-emerald-50 text-emerald-600", subtitle: "30-day edge uptime" },
  ];

  return (
    <>
      <Header
        title="STP Locations & Gateway Edge Telemetry"
        subtitle="Unified supervisory view: Plant capacity, treatment health, and IoT edge hardware status."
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

        <LocationsTable />
      </main>
    </>
  );
}
