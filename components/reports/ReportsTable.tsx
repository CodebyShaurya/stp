"use client";

import { useState } from "react";
import { Download, Eye, FileText, Search } from "lucide-react";
import { Card, IconTile } from "@/components/ui/Card";
import { reports, reportTypes, type ReportType } from "@/data/reports";
import { cn } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  Draft: "bg-slate-100 text-slate-700",
  Ready: "bg-blue-50 text-blue-700",
  Approved: "bg-emerald-50 text-emerald-700",
  Sent: "bg-purple-50 text-purple-700",
};

const typeStyles: Record<string, string> = {
  Compliance: "bg-emerald-50 text-emerald-700",
  Performance: "bg-blue-50 text-blue-700",
  Maintenance: "bg-amber-50 text-amber-700",
  Lab: "bg-indigo-50 text-indigo-700",
};

export function ReportsTable() {
  const [activeType, setActiveType] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filtered = reports.filter((r) => {
    const matchType = activeType === "All" || r.type === activeType;
    const matchSearch =
      search === "" ||
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.plant.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <IconTile icon={FileText} />
          <div>
            <h3 className="text-lg font-medium text-ink">Generated Reports & Audits</h3>
            <p className="text-xs text-slate-500">Official regulatory documentation, performance summaries, and lab reports</p>
          </div>
        </div>
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search reports by title or plant..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 rounded-xl border border-slate-200 bg-canvas py-1.5 pl-8 pr-3 text-xs text-ink outline-none placeholder:text-slate-400 focus:border-brand focus:ring-1 focus:ring-brand"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-1.5 rounded-2xl bg-canvas p-1.5">
        {reportTypes.map((type) => (
          <button
            key={type}
            onClick={() => setActiveType(type)}
            className={cn(
              "rounded-xl px-3.5 py-1.5 text-xs font-medium transition",
              activeType === type
                ? "bg-white text-ink shadow-sm"
                : "text-slate-500 hover:text-ink"
            )}
          >
            {type}
            <span
              className={cn(
                "ml-1.5 inline-flex items-center justify-center rounded-full px-1.5 py-0.2 text-[10px]",
                activeType === type ? "bg-brand/10 text-brand" : "bg-slate-200 text-slate-600"
              )}
            >
              {type === "All" ? reports.length : reports.filter((r) => r.type === type).length}
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto -mx-5 px-5">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-medium uppercase tracking-wider text-slate-400">
              <th className="pb-3 pr-4 font-medium">Report ID</th>
              <th className="pb-3 pr-4 font-medium">Report Title</th>
              <th className="pb-3 pr-4 font-medium">Type</th>
              <th className="pb-3 pr-4 font-medium">Plant</th>
              <th className="pb-3 pr-4 font-medium">Generated Date</th>
              <th className="pb-3 pr-4 font-medium">Status</th>
              <th className="pb-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((report) => (
              <tr key={report.id} className="group hover:bg-canvas/60 transition-colors">
                <td className="py-3 pr-4 font-mono text-xs text-slate-500">{report.id}</td>
                <td className="py-3 pr-4 font-medium text-ink max-w-[280px]">{report.title}</td>
                <td className="py-3 pr-4">
                  <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium", typeStyles[report.type])}>
                    {report.type}
                  </span>
                </td>
                <td className="py-3 pr-4 text-slate-600 whitespace-nowrap">{report.plant}</td>
                <td className="py-3 pr-4 text-xs text-slate-500 whitespace-nowrap">{report.generatedDate}</td>
                <td className="py-3 pr-4">
                  <span className={cn("inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium", statusStyles[report.status])}>
                    {report.status}
                  </span>
                </td>
                <td className="py-3 text-right whitespace-nowrap">
                  <div className="flex items-center justify-end gap-1.5">
                    <button className="inline-flex items-center gap-1 rounded-lg bg-canvas px-2.5 py-1 text-xs font-medium text-brand-dark transition-colors hover:bg-brand hover:text-white">
                      <Eye size={13} />
                      View
                    </button>
                    <button className="inline-flex items-center gap-1 rounded-lg bg-canvas px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200">
                      <Download size={13} />
                      PDF
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="py-10 text-center text-slate-400">
                  No reports found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
        <span>Showing {filtered.length} of {reports.length} reports</span>
        <span>Certified CPCB & SPCB compliant</span>
      </div>
    </Card>
  );
}
