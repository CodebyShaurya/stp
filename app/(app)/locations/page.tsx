import type { Metadata } from "next";
import { MapPin, CheckCircle2, AlertTriangle, Activity } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, IconTile } from "@/components/ui/Card";
import { LocationsTable } from "@/components/locations/LocationsTable";
import { plants, statusCounts } from "@/data/plants";

export const metadata: Metadata = {
  title: "STP Locations",
  description: "Monitor and manage all sewage treatment plant sites across your network.",
};

export default function LocationsPage() {
  const total = plants.length;
  const active = statusCounts.healthy;
  const attention = statusCounts.warning + statusCounts.critical;

  const summaryCards = [
    { title: "Total STP Locations", value: String(total), icon: MapPin, color: "bg-sky-50 text-sky-600", subtitle: "Across 5 NCR regions" },
    { title: "Active & Optimal", value: String(active), icon: CheckCircle2, color: "bg-emerald-50 text-emerald-600", subtitle: "Operating within standards" },
    { title: "Needs Attention", value: String(attention), icon: AlertTriangle, color: "bg-amber-50 text-amber-700", subtitle: "Warning or critical status" },
    { title: "Avg Utilization", value: "78%", icon: Activity, color: "bg-indigo-50 text-indigo-600", subtitle: "Total capacity 820 MLD" },
  ];

  return (
    <>
      <Header
        title="STP Locations"
        subtitle="Monitor and manage all sewage treatment plant sites across your network."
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
