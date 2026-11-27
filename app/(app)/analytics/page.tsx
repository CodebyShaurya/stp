import type { Metadata } from "next";
import { LineChart, Gauge, Droplets, CheckCircle } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, IconTile } from "@/components/ui/Card";
import { EfficiencyTrendChart } from "@/components/analytics/EfficiencyTrendChart";
import { ParameterCards } from "@/components/analytics/ParameterCards";
import { TopPlantsTable } from "@/components/analytics/TopPlantsTable";

export const metadata: Metadata = {
  title: "Analytics",
  description: "In-depth analysis of treatment performance, sensor trends, and operational efficiency.",
};

const summaryCards = [
  { title: "Avg Efficiency", value: "94.8%", icon: Gauge, color: "bg-sky-50 text-sky-600", subtitle: "+1.2% over last month" },
  { title: "Avg DO Level", value: "5.6 mg/L", icon: Droplets, color: "bg-emerald-50 text-emerald-600", subtitle: "Within optimal range 4-8" },
  { title: "Water Treated Today", value: "10,800 m³", icon: LineChart, color: "bg-indigo-50 text-indigo-600", subtitle: "Across 24 operational STPs" },
  { title: "Compliance Rate", value: "98.2%", icon: CheckCircle, color: "bg-amber-50 text-amber-700", subtitle: "Exceeding CPCB standards" },
];

export default function AnalyticsPage() {
  return (
    <>
      <Header
        title="Analytics & Performance"
        subtitle="In-depth analysis of biochemical treatment performance, parameter trends, and efficiency."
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

        <EfficiencyTrendChart />

        <div>
          <h2 className="mb-3 text-base font-medium text-ink">Water Quality Parameter Trends</h2>
          <ParameterCards />
        </div>

        <TopPlantsTable />
      </main>
    </>
  );
}
