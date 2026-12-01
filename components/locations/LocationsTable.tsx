"use client";

import { useState } from "react";
import type { PlantStatus } from "@/types";
import { plants } from "@/data/plants";
import { plantStatusStyles } from "@/lib/theme";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { Router, MapPin, CheckCircle2, AlertOctagon, Activity } from "lucide-react";

interface MergedPlantRow {
  id: string;
  name: string;
  region: string;
  status: PlantStatus;
  capacityMLD: number;
  utilization: number;
  lastUpdated: string;
  gatewayId: string;
  gatewayModel: string;
  gatewayIp: string;
  gatewayStatus: "Online" | "Offline";
  gatewayUptime: number;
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

const gatewaysOfflineList = ["STP-NOI-02", "STP-GUR-04", "STP-FAR-02"];

const mergedRows: MergedPlantRow[] = plants.map((p, idx) => {
  const regionCode = p.id.split("-")[1];
  const numStr = p.id.split("-")[2];
  const isOffline = gatewaysOfflineList.includes(p.id);

  return {
    id: p.id,
    name: p.name,
    region: regionMap[regionCode] ?? regionCode,
    status: p.status,
    capacityMLD: capacities[p.id] ?? 30,
    utilization: utilizations[p.id] ?? 75,
    lastUpdated: isOffline ? "3 hours ago" : `${(idx % 5) + 1} min ago`,
    gatewayId: `GW-${regionCode}-${numStr}`,
    gatewayModel: idx % 2 === 0 ? "Advantech ICR-3241" : "Teltonika RUTX11",
    gatewayIp: `10.${idx + 1}.1.10`,
    gatewayStatus: isOffline ? "Offline" : "Online",
    gatewayUptime: isOffline ? 88.5 : +(98.5 + (idx % 15) * 0.1).toFixed(1),
  };
});

type Filter = "all" | PlantStatus;
const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "All Plants" },
  { key: "healthy", label: "Healthy" },
  { key: "warning", label: "Warning" },
  { key: "critical", label: "Critical" },
];

export function LocationsTable() {
  const [active, setActive] = useState<Filter>("all");
  const [viewMode, setViewMode] = useState<"merged" | "plants" | "gateways">("merged");

  const rows = active === "all" ? mergedRows : mergedRows.filter((r) => r.status === active);

  return (
    <Card className="overflow-hidden p-0">
      {/* Header Bar with View Mode Toggle */}
      <div className="flex flex-col gap-3 border-b border-slate-100 px-6 pt-5 pb-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-semibold text-ink flex items-center gap-2">
            <MapPin size={18} className="text-brand" /> Merged Plant Locations & IoT Edge Gateways
          </h3>
          <p className="text-xs text-slate-500">
            Integrated supervisory matrix: plant capacity, biochemical state, and telemetry gateway heartbeat
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex gap-1 rounded-xl bg-canvas p-1 self-start sm:self-auto">
          <button
            onClick={() => setViewMode("merged")}
            className={cn(
              "rounded-lg px-3 py-1 text-xs font-medium transition",
              viewMode === "merged" ? "bg-white text-ink shadow-sm" : "text-slate-500 hover:text-ink"
            )}
          >
            Merged Master View
          </button>
          <button
            onClick={() => setViewMode("plants")}
            className={cn(
              "rounded-lg px-3 py-1 text-xs font-medium transition",
              viewMode === "plants" ? "bg-white text-ink shadow-sm" : "text-slate-500 hover:text-ink"
            )}
          >
            Plant Capacity
          </button>
          <button
            onClick={() => setViewMode("gateways")}
            className={cn(
              "rounded-lg px-3 py-1 text-xs font-medium transition",
              viewMode === "gateways" ? "bg-white text-ink shadow-sm" : "text-slate-500 hover:text-ink"
            )}
          >
            IoT Gateways
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-1 border-b border-slate-100 px-6 pt-2 pb-0">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setActive(f.key)}
            className={cn(
              "rounded-t-lg px-4 py-2 text-xs font-medium transition",
              active === f.key ? "border-b-2 border-brand text-brand" : "text-slate-500 hover:text-ink"
            )}
          >
            {f.label}
            <span
              className={cn(
                "ml-2 inline-flex h-4 min-w-[18px] items-center justify-center rounded-full px-1 text-[10px] font-medium",
                active === f.key ? "bg-brand/10 text-brand" : "bg-slate-100 text-slate-500"
              )}
            >
              {f.key === "all" ? mergedRows.length : mergedRows.filter((r) => r.status === f.key).length}
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="border-b border-slate-100 uppercase tracking-wider text-slate-400 font-medium">
              <th className="px-6 py-3">Plant ID</th>
              <th className="px-6 py-3">Plant Name</th>
              <th className="px-6 py-3">Region</th>
              <th className="px-6 py-3">Plant Status</th>
              {(viewMode === "merged" || viewMode === "plants") && (
                <>
                  <th className="px-6 py-3 text-right">Capacity (MLD)</th>
                  <th className="px-6 py-3 text-right">Utilization</th>
                </>
              )}
              {(viewMode === "merged" || viewMode === "gateways") && (
                <>
                  <th className="px-6 py-3">Linked Gateway</th>
                  <th className="px-6 py-3">Gateway IP</th>
                  <th className="px-6 py-3">Gateway Status</th>
                  <th className="px-6 py-3 text-right">Uptime</th>
                </>
              )}
              <th className="px-6 py-3">Last Telemetry</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => {
              const style = plantStatusStyles[row.status];
              return (
                <tr key={row.id} className="transition hover:bg-slate-50/60">
                  <td className="whitespace-nowrap px-6 py-3 font-mono text-[11px] text-slate-500">{row.id}</td>
                  <td className="whitespace-nowrap px-6 py-3 font-semibold text-ink">{row.name}</td>
                  <td className="whitespace-nowrap px-6 py-3 text-slate-600">{row.region}</td>
                  <td className="whitespace-nowrap px-6 py-3">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                        row.status === "healthy" && "bg-emerald-50 text-emerald-700",
                        row.status === "warning" && "bg-amber-50 text-amber-700",
                        row.status === "critical" && "bg-red-50 text-red-600"
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", style.dot)} />
                      {style.label}
                    </span>
                  </td>

                  {(viewMode === "merged" || viewMode === "plants") && (
                    <>
                      <td className="whitespace-nowrap px-6 py-3 text-right tabular-nums text-slate-600 font-mono">
                        {row.capacityMLD}
                      </td>
                      <td className="whitespace-nowrap px-6 py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="h-1.5 w-14 rounded-full bg-slate-100">
                            <div
                              className={cn(
                                "h-1.5 rounded-full",
                                row.utilization >= 85 ? "bg-red-400" : row.utilization >= 70 ? "bg-brand" : "bg-emerald-400"
                              )}
                              style={{ width: `${row.utilization}%` }}
                            />
                          </div>
                          <span className="tabular-nums font-mono text-slate-600">{row.utilization}%</span>
                        </div>
                      </td>
                    </>
                  )}

                  {(viewMode === "merged" || viewMode === "gateways") && (
                    <>
                      <td className="whitespace-nowrap px-6 py-3">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-700">
                          <Router size={13} className="text-slate-400" />
                          <span>{row.gatewayId}</span>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-6 py-3 font-mono text-[11px] text-slate-500">
                        {row.gatewayIp}
                      </td>
                      <td className="whitespace-nowrap px-6 py-3">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
                            row.gatewayStatus === "Online"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-rose-50 text-rose-600"
                          )}
                        >
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              row.gatewayStatus === "Online" ? "bg-emerald-500" : "bg-rose-500"
                            )}
                          />
                          {row.gatewayStatus}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-6 py-3 text-right font-mono tabular-nums text-slate-600">
                        {row.gatewayUptime}%
                      </td>
                    </>
                  )}

                  <td className="whitespace-nowrap px-6 py-3 text-slate-400">{row.lastUpdated}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-slate-100 px-6 py-3 text-xs text-slate-500">
        <span>Showing {rows.length} of {mergedRows.length} merged plant and gateway sites</span>
        <span>Auto-synced via MQTT Broker</span>
      </div>
    </Card>
  );
}
