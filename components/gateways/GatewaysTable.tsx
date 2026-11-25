"use client";

import { useState } from "react";
import type { Gateway } from "@/data/gateways";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

type StatusFilter = "all" | "Online" | "Offline";

const filterOptions: { label: string; value: StatusFilter }[] = [
  { label: "All", value: "all" },
  { label: "Online", value: "Online" },
  { label: "Offline", value: "Offline" },
];

export function GatewaysTable({ gateways }: { gateways: Gateway[] }) {
  const [activeFilter, setActiveFilter] = useState<StatusFilter>("all");

  const filtered = activeFilter === "all"
    ? gateways
    : gateways.filter((g) => g.status === activeFilter);

  return (
    <Card>
      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-2">
        {filterOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setActiveFilter(opt.value)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-sm font-medium transition",
              activeFilter === opt.value
                ? "bg-brand text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[1000px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-medium uppercase tracking-wider text-slate-400">
              <th className="pb-3 pr-4 font-medium">Gateway ID</th>
              <th className="pb-3 pr-4 font-medium">Plant</th>
              <th className="pb-3 pr-4 font-medium">Model</th>
              <th className="pb-3 pr-4 font-medium">IP Address</th>
              <th className="pb-3 pr-4 font-medium">Sensors</th>
              <th className="pb-3 pr-4 font-medium">Status</th>
              <th className="pb-3 pr-4 font-medium">Uptime</th>
              <th className="pb-3 font-medium">Last Heartbeat</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((gw) => (
              <tr key={gw.id} className="group">
                <td className="py-3.5 pr-4 font-medium text-ink">{gw.id}</td>
                <td className="py-3.5 pr-4 text-slate-600">{gw.plant}</td>
                <td className="py-3.5 pr-4 text-slate-500">{gw.model}</td>
                <td className="py-3.5 pr-4">
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600">
                    {gw.ipAddress}
                  </code>
                </td>
                <td className="py-3.5 pr-4 text-slate-600">{gw.sensorsConnected}</td>
                <td className="py-3.5 pr-4">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
                      gw.status === "Online"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-600"
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        gw.status === "Online" ? "bg-emerald-500" : "bg-red-500"
                      )}
                    />
                    {gw.status}
                  </span>
                </td>
                <td className="py-3.5 pr-4">
                  <span
                    className={cn(
                      "text-sm font-medium",
                      gw.uptime >= 99 ? "text-emerald-600" : gw.uptime >= 95 ? "text-amber-600" : "text-red-600"
                    )}
                  >
                    {gw.uptime}%
                  </span>
                </td>
                <td className="py-3.5 text-slate-500">{gw.lastHeartbeat}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Count footer */}
      <p className="mt-4 text-sm text-slate-400">
        Showing {filtered.length} of {gateways.length} gateways
      </p>
    </Card>
  );
}
