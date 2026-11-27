"use client";

import { useState } from "react";
import { BellRing, Search } from "lucide-react";
import { Card, IconTile } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { allAlerts } from "@/data/alerts";
import type { Severity } from "@/types";
import { cn } from "@/lib/utils";

type SeverityFilter = "All" | Severity;
type StatusFilter = "All" | "Open" | "Acknowledged" | "In progress" | "Resolved";

const severityTabs: SeverityFilter[] = ["All", "critical", "warning", "info"];
const statusTabs: StatusFilter[] = ["All", "Open", "Acknowledged", "In progress", "Resolved"];

const alertStatusStyles: Record<string, string> = {
  Open: "bg-red-50 text-red-700",
  Acknowledged: "bg-amber-50 text-amber-700",
  "In progress": "bg-sky-50 text-sky-700",
  Resolved: "bg-emerald-50 text-emerald-700",
};

export function AlertsTable() {
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>("All");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [search, setSearch] = useState("");

  const filtered = allAlerts.filter((a) => {
    const matchSeverity = severityFilter === "All" || a.severity === severityFilter;
    const matchStatus = statusFilter === "All" || a.status === statusFilter;
    const matchSearch =
      search === "" ||
      a.description.toLowerCase().includes(search.toLowerCase()) ||
      a.id.toLowerCase().includes(search.toLowerCase()) ||
      a.plant.toLowerCase().includes(search.toLowerCase()) ||
      a.sourceId.toLowerCase().includes(search.toLowerCase());
    return matchSeverity && matchStatus && matchSearch;
  });

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <IconTile icon={BellRing} />
          <div>
            <h3 className="text-lg font-medium text-ink">Active & Historical Alerts</h3>
            <p className="text-xs text-slate-500">Live operational incident log and automated alert triggers</p>
          </div>
        </div>
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search alerts, plants, sensors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 rounded-xl border border-slate-200 bg-canvas py-1.5 pl-8 pr-3 text-xs text-ink outline-none placeholder:text-slate-400 focus:border-brand focus:ring-1 focus:ring-brand"
          />
        </div>
      </div>

      {/* Filter rows */}
      <div className="flex flex-col gap-2 pt-1 border-t border-slate-100">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-slate-400 mr-2">Severity:</span>
          {severityTabs.map((sev) => (
            <button
              key={sev}
              onClick={() => setSeverityFilter(sev)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium capitalize transition",
                severityFilter === sev
                  ? "bg-ink text-white"
                  : "bg-canvas text-slate-600 hover:bg-slate-200"
              )}
            >
              {sev}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-slate-400 mr-2">Status:</span>
          {statusTabs.map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition",
                statusFilter === st
                  ? "bg-brand text-white"
                  : "bg-canvas text-slate-600 hover:bg-slate-200"
              )}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto -mx-5 px-5">
        <table className="w-full min-w-[850px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-medium uppercase tracking-wider text-slate-400">
              <th className="pb-3 pr-4 font-medium">Alert ID</th>
              <th className="pb-3 pr-4 font-medium">Severity</th>
              <th className="pb-3 pr-4 font-medium">Plant</th>
              <th className="pb-3 pr-4 font-medium">Source</th>
              <th className="pb-3 pr-4 font-medium">Description</th>
              <th className="pb-3 pr-4 font-medium">Time</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((alert) => (
              <tr key={alert.id} className="group hover:bg-canvas/60 transition-colors">
                <td className="py-3 pr-4 font-mono text-xs text-slate-500">{alert.id}</td>
                <td className="py-3 pr-4">
                  <StatusBadge severity={alert.severity} />
                </td>
                <td className="py-3 pr-4 font-medium text-ink whitespace-nowrap">{alert.plant}</td>
                <td className="py-3 pr-4">
                  <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600 font-mono">
                    {alert.sourceId}
                  </span>
                </td>
                <td className="py-3 pr-4 text-slate-600 max-w-[320px]">{alert.description}</td>
                <td className="py-3 pr-4 text-xs text-slate-400 whitespace-nowrap">{alert.time}</td>
                <td className="py-3">
                  <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", alertStatusStyles[alert.status])}>
                    {alert.status}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="py-10 text-center text-slate-400">
                  No alerts match your filter criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
        <span>Showing {filtered.length} of {allAlerts.length} total recorded alerts</span>
        <span>Auto-sync interval: 30 seconds</span>
      </div>
    </Card>
  );
}
