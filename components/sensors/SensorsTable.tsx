"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

type SensorType = "All" | "DO" | "pH" | "Turbidity" | "Flow" | "Temperature" | "TSS";

interface SensorRow {
  id: string;
  type: SensorType;
  plant: string;
  reading: string;
  unit: string;
  status: "Online" | "Offline" | "Maintenance";
  lastSync: string;
}

const sensorData: SensorRow[] = [
  { id: "SNS-DO-001", type: "DO", plant: "STP Delhi 01", reading: "6.8", unit: "mg/L", status: "Online", lastSync: "1 min ago" },
  { id: "SNS-DO-002", type: "DO", plant: "STP Noida 03", reading: "5.2", unit: "mg/L", status: "Online", lastSync: "2 min ago" },
  { id: "SNS-PH-001", type: "pH", plant: "STP Delhi 01", reading: "7.1", unit: "pH", status: "Online", lastSync: "1 min ago" },
  { id: "SNS-PH-002", type: "pH", plant: "STP Gurugram 02", reading: "6.9", unit: "pH", status: "Offline", lastSync: "3 hrs ago" },
  { id: "SNS-PH-003", type: "pH", plant: "STP Faridabad 01", reading: "7.4", unit: "pH", status: "Online", lastSync: "4 min ago" },
  { id: "SNS-TU-001", type: "Turbidity", plant: "STP Delhi 03", reading: "4.5", unit: "NTU", status: "Online", lastSync: "2 min ago" },
  { id: "SNS-TU-002", type: "Turbidity", plant: "STP Ghaziabad 01", reading: "3.8", unit: "NTU", status: "Maintenance", lastSync: "1 hr ago" },
  { id: "SNS-FL-001", type: "Flow", plant: "STP Delhi 04", reading: "12.4", unit: "MLD", status: "Online", lastSync: "30 sec ago" },
  { id: "SNS-FL-002", type: "Flow", plant: "STP Noida 01", reading: "8.6", unit: "MLD", status: "Online", lastSync: "1 min ago" },
  { id: "SNS-FL-003", type: "Flow", plant: "STP Gurugram 01", reading: "15.2", unit: "MLD", status: "Online", lastSync: "45 sec ago" },
  { id: "SNS-TM-001", type: "Temperature", plant: "STP Delhi 02", reading: "28.4", unit: "°C", status: "Online", lastSync: "1 min ago" },
  { id: "SNS-TM-002", type: "Temperature", plant: "STP Faridabad 03", reading: "27.1", unit: "°C", status: "Online", lastSync: "3 min ago" },
  { id: "SNS-TS-001", type: "TSS", plant: "STP Delhi 06", reading: "18.5", unit: "mg/L", status: "Online", lastSync: "2 min ago" },
  { id: "SNS-TS-002", type: "TSS", plant: "STP Noida 04", reading: "22.3", unit: "mg/L", status: "Offline", lastSync: "5 hrs ago" },
  { id: "SNS-DO-003", type: "DO", plant: "STP Gurugram 03", reading: "7.1", unit: "mg/L", status: "Online", lastSync: "1 min ago" },
  { id: "SNS-PH-004", type: "pH", plant: "STP Ghaziabad 02", reading: "7.0", unit: "pH", status: "Online", lastSync: "2 min ago" },
];

const typeFilters: SensorType[] = ["All", "DO", "pH", "Turbidity", "Flow", "Temperature", "TSS"];

const statusColors: Record<SensorRow["status"], { badge: string; dot: string }> = {
  Online: { badge: "bg-emerald-50 text-emerald-700", dot: "bg-emerald-500" },
  Offline: { badge: "bg-red-50 text-red-600", dot: "bg-red-500" },
  Maintenance: { badge: "bg-amber-50 text-amber-700", dot: "bg-amber-400" },
};

export function SensorsTable() {
  const [active, setActive] = useState<SensorType>("All");
  const rows = active === "All" ? sensorData : sensorData.filter((r) => r.type === active);

  return (
    <Card className="overflow-hidden p-0">
      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-1 border-b border-slate-100 px-6 pt-5 pb-0">
        {typeFilters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={cn(
              "rounded-t-lg px-4 py-2.5 text-sm font-medium transition",
              active === f
                ? "border-b-2 border-brand text-brand"
                : "text-slate-500 hover:text-ink"
            )}
          >
            {f}
            <span className={cn(
              "ml-2 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-xs font-medium",
              active === f ? "bg-brand/10 text-brand" : "bg-slate-100 text-slate-500"
            )}>
              {f === "All" ? sensorData.length : sensorData.filter((r) => r.type === f).length}
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wider text-slate-400">
              <th className="px-6 py-3.5">Sensor ID</th>
              <th className="px-6 py-3.5">Type</th>
              <th className="px-6 py-3.5">Plant</th>
              <th className="px-6 py-3.5 text-right">Reading</th>
              <th className="px-6 py-3.5">Unit</th>
              <th className="px-6 py-3.5">Status</th>
              <th className="px-6 py-3.5">Last Sync</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => {
              const sc = statusColors[row.status];
              return (
                <tr key={row.id} className="transition hover:bg-slate-50/60">
                  <td className="whitespace-nowrap px-6 py-3.5 font-mono text-xs text-slate-500">{row.id}</td>
                  <td className="whitespace-nowrap px-6 py-3.5">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">{row.type}</span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-3.5 font-medium text-ink">{row.plant}</td>
                  <td className="whitespace-nowrap px-6 py-3.5 text-right tabular-nums font-semibold text-ink">{row.reading}</td>
                  <td className="whitespace-nowrap px-6 py-3.5 text-slate-500">{row.unit}</td>
                  <td className="whitespace-nowrap px-6 py-3.5">
                    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", sc.badge)}>
                      <span className={cn("h-1.5 w-1.5 rounded-full", sc.dot)} />
                      {row.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-3.5 text-slate-500">{row.lastSync}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-slate-100 px-6 py-3.5 text-xs text-slate-500">
        <span>Showing {rows.length} of {sensorData.length} sensors</span>
        <span>Last refreshed: just now</span>
      </div>
    </Card>
  );
}
