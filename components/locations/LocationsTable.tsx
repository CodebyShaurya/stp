"use client";

import { useState } from "react";
import type { PlantStatus } from "@/types";
import { plants } from "@/data/plants";
import { plantStatusStyles } from "@/lib/theme";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

interface PlantRow {
  id: string;
  name: string;
  region: string;
  status: PlantStatus;
  capacityMLD: number;
  utilization: number;
  lastUpdated: string;
}

const regionMap: Record<string, string> = {
  DEL: "Delhi",
  NOI: "Noida",
  GUR: "Gurugram",
  GHA: "Ghaziabad",
  FAR: "Faridabad",
};

const capacities: Record<string, number> = {
  "STP-DEL-01": 50, "STP-DEL-02": 35, "STP-DEL-03": 45, "STP-DEL-04": 60, "STP-DEL-05": 30,
  "STP-DEL-06": 40, "STP-DEL-07": 55, "STP-DEL-08": 25,
  "STP-NOI-01": 30, "STP-NOI-02": 40, "STP-NOI-03": 25, "STP-NOI-04": 35, "STP-NOI-05": 20,
  "STP-GUR-01": 45, "STP-GUR-02": 30, "STP-GUR-03": 50, "STP-GUR-04": 35, "STP-GUR-05": 25,
  "STP-GHA-01": 20, "STP-GHA-02": 30, "STP-GHA-03": 25,
  "STP-FAR-01": 35, "STP-FAR-02": 20, "STP-FAR-03": 30,
};

const utilizations: Record<string, number> = {
  "STP-DEL-01": 92, "STP-DEL-02": 78, "STP-DEL-03": 65, "STP-DEL-04": 84, "STP-DEL-05": 73,
  "STP-DEL-06": 81, "STP-DEL-07": 88, "STP-DEL-08": 70,
  "STP-NOI-01": 76, "STP-NOI-02": 58, "STP-NOI-03": 82, "STP-NOI-04": 79, "STP-NOI-05": 85,
  "STP-GUR-01": 90, "STP-GUR-02": 74, "STP-GUR-03": 83, "STP-GUR-04": 42, "STP-GUR-05": 77,
  "STP-GHA-01": 68, "STP-GHA-02": 80, "STP-GHA-03": 75,
  "STP-FAR-01": 86, "STP-FAR-02": 71, "STP-FAR-03": 69,
};

const updatedTimes: Record<string, string> = {
  "STP-DEL-01": "2 min ago", "STP-DEL-02": "5 min ago", "STP-DEL-03": "12 min ago",
  "STP-DEL-04": "1 min ago", "STP-DEL-05": "8 min ago", "STP-DEL-06": "3 min ago",
  "STP-DEL-07": "6 min ago", "STP-DEL-08": "15 min ago",
  "STP-NOI-01": "4 min ago", "STP-NOI-02": "22 min ago", "STP-NOI-03": "1 min ago",
  "STP-NOI-04": "7 min ago", "STP-NOI-05": "9 min ago",
  "STP-GUR-01": "2 min ago", "STP-GUR-02": "11 min ago", "STP-GUR-03": "3 min ago",
  "STP-GUR-04": "45 min ago", "STP-GUR-05": "5 min ago",
  "STP-GHA-01": "6 min ago", "STP-GHA-02": "4 min ago", "STP-GHA-03": "10 min ago",
  "STP-FAR-01": "3 min ago", "STP-FAR-02": "14 min ago", "STP-FAR-03": "7 min ago",
};

const plantRows: PlantRow[] = plants.map((p) => {
  const regionCode = p.id.split("-")[1];
  return {
    id: p.id,
    name: p.name,
    region: regionMap[regionCode] ?? regionCode,
    status: p.status,
    capacityMLD: capacities[p.id] ?? 30,
    utilization: utilizations[p.id] ?? 75,
    lastUpdated: updatedTimes[p.id] ?? "10 min ago",
  };
});

type Filter = "all" | PlantStatus;
const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "healthy", label: "Healthy" },
  { key: "warning", label: "Warning" },
  { key: "critical", label: "Critical" },
];

export function LocationsTable() {
  const [active, setActive] = useState<Filter>("all");
  const rows = active === "all" ? plantRows : plantRows.filter((r) => r.status === active);

  return (
    <Card className="overflow-hidden p-0">
      {/* Filter tabs */}
      <div className="flex items-center gap-1 border-b border-slate-100 px-6 pt-5 pb-0">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setActive(f.key)}
            className={cn(
              "rounded-t-lg px-4 py-2.5 text-sm font-medium transition",
              active === f.key
                ? "border-b-2 border-brand text-brand"
                : "text-slate-500 hover:text-ink"
            )}
          >
            {f.label}
            <span className={cn(
              "ml-2 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-xs font-medium",
              active === f.key ? "bg-brand/10 text-brand" : "bg-slate-100 text-slate-500"
            )}>
              {f.key === "all" ? plantRows.length : plantRows.filter((r) => r.status === f.key).length}
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wider text-slate-400">
              <th className="px-6 py-3.5">Plant ID</th>
              <th className="px-6 py-3.5">Plant Name</th>
              <th className="px-6 py-3.5">Region</th>
              <th className="px-6 py-3.5">Status</th>
              <th className="px-6 py-3.5 text-right">Capacity (MLD)</th>
              <th className="px-6 py-3.5 text-right">Utilization (%)</th>
              <th className="px-6 py-3.5">Last Updated</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => {
              const style = plantStatusStyles[row.status];
              return (
                <tr key={row.id} className="transition hover:bg-slate-50/60">
                  <td className="whitespace-nowrap px-6 py-3.5 font-mono text-xs text-slate-500">{row.id}</td>
                  <td className="whitespace-nowrap px-6 py-3.5 font-medium text-ink">{row.name}</td>
                  <td className="whitespace-nowrap px-6 py-3.5 text-slate-600">{row.region}</td>
                  <td className="whitespace-nowrap px-6 py-3.5">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
                      row.status === "healthy" && "bg-emerald-50 text-emerald-700",
                      row.status === "warning" && "bg-amber-50 text-amber-700",
                      row.status === "critical" && "bg-red-50 text-red-600",
                    )}>
                      <span className={cn("h-1.5 w-1.5 rounded-full", style.dot)} />
                      {style.label}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-3.5 text-right tabular-nums text-slate-600">{row.capacityMLD}</td>
                  <td className="whitespace-nowrap px-6 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="h-1.5 w-16 rounded-full bg-slate-100">
                        <div
                          className={cn(
                            "h-1.5 rounded-full",
                            row.utilization >= 85 ? "bg-red-400" : row.utilization >= 70 ? "bg-brand" : "bg-emerald-400"
                          )}
                          style={{ width: `${row.utilization}%` }}
                        />
                      </div>
                      <span className="tabular-nums text-slate-600">{row.utilization}%</span>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-3.5 text-slate-500">{row.lastUpdated}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-slate-100 px-6 py-3.5 text-xs text-slate-500">
        <span>Showing {rows.length} of {plantRows.length} locations</span>
        <span>Last refreshed: just now</span>
      </div>
    </Card>
  );
}
