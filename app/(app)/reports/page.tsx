import type { Metadata } from "next";
import { FileText, Calendar, Clock, ShieldCheck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, IconTile } from "@/components/ui/Card";
import { ReportsTable } from "@/components/reports/ReportsTable";
import { reportsSummary } from "@/data/reports";

export const metadata: Metadata = {
  title: "Reports",
  description: "Generate, view, and download compliance, performance, and maintenance reports.",
};

const summaryCards = [
  { title: "Total Reports", value: String(reportsSummary.total), icon: FileText, color: "bg-sky-50 text-sky-600", subtitle: "All generated archives" },
  { title: "Generated This Month", value: String(reportsSummary.thisMonth), icon: Calendar, color: "bg-indigo-50 text-indigo-600", subtitle: "November 2026 filings" },
  { title: "Pending Review", value: String(reportsSummary.pendingReview), icon: Clock, color: "bg-amber-50 text-amber-700", subtitle: "Awaiting auditor sign-off" },
  { title: "Compliance Reports", value: String(reportsSummary.compliance), icon: ShieldCheck, color: "bg-emerald-50 text-emerald-600", subtitle: "CPCB / DPCC submissions" },
];

export default function ReportsPage() {
  return (
    <>
      <Header
        title="Reports & Compliance"
        subtitle="Generate, view, and export compliance filings, performance audits, and lab test sheets."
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

        <ReportsTable />
      </main>
    </>
  );
}
