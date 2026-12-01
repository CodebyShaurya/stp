"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { Radio, TrendingDown, TrendingUp, Minus } from "lucide-react";

type SensorType = "All" | "DO" | "pH" | "Turbidity" | "Flow" | "Temperature" | "TSS";

interface SensorRow {
  id: string;
  type: SensorType;
  plant: string;
  reading: string;
  avg15m: string;
  delta15m: number;
  unit: string;
  nominalRange: string;
  status: "Online" | "Offline" | "Maintenance";
  lastSync: string;
}

const sensorData: SensorRow[] = [
  { id: "SNS-DO-001", type: "DO", plant: "STP Delhi 01", reading: "6.8", avg15m: "6.7", delta15m: 0.1, unit: "mg/L", nominalRange: "4.0 - 8.0", status: "Online", lastSync: "30 sec ago" },
  { id: "SNS-DO-002", type: "DO", plant: "STP Noida 03", reading: "5.2", avg15m: "5.3", delta15m: -0.1, unit: "mg/L", nominalRange: "4.0 - 8.0", status: "Online", lastSync: "1 min ago" },
  { id: "SNS-PH-001", type: "pH", plant: "STP Delhi 01", reading: "7.1", avg15m: "7.1", delta15m: 0.0, unit: "pH", nominalRange: "6.5 - 8.5", status: "Online", lastSync: "45 sec ago" },
  { id: "SNS-PH-002", type: "pH", plant: "STP Gurugram 02", reading: "6.9", avg15m: "6.9", delta15m: -0.2, unit: "pH", nominalRange: "6.5 - 8.5", status: "Offline", lastSync: "3 hrs ago" },
  { id: "SNS-PH-003", type: "pH", plant: "STP Faridabad 01", reading: "7.4", avg15m: "7.3", delta15m: 0.1, unit: "pH", nominalRange: "6.5 - 8.5", status: "Online", lastSync: "1 min ago" },
  { id: "SNS-TU-001", type: "Turbidity", plant: "STP Delhi 03", reading: "4.5", avg15m: "4.8", delta15m: -0.3, unit: "NTU", nominalRange: "< 20.0", status: "Online", lastSync: "30 sec ago" },
  { id: "SNS-TU-002", type: "Turbidity", plant: "STP Ghaziabad 01", reading: "3.8", avg15m: "3.9", delta15m: -0.1, unit: "NTU", nominalRange: "< 20.0", status: "Maintenance", lastSync: "1 hr ago" },
  { id: "SNS-FL-001", type: "Flow", plant: "STP Delhi 04", reading: "12.4", avg15m: "12.1", delta15m: 0.3, unit: "MLD", nominalRange: "8.0 - 15.0", status: "Online", lastSync: "15 sec ago" },
  { id: "SNS-FL-002", type: "Flow", plant: "STP Noida 01", reading: "8.6", avg15m: "8.7", delta15m: -0.1, unit: "MLD", nominalRange: "6.0 - 12.0", status: "Online", lastSync: "1 min ago" },
  { id: "SNS-FL-003", type: "Flow", plant: "STP Gurugram 01", reading: "15.2", avg15m: "15.0", delta15m: 0.2, unit: "MLD", nominalRange: "10.0 - 18.0", status: "Online", lastSync: "20 sec ago" },
  { id: "SNS-TM-001", type: "Temperature", plant: "STP Delhi 02", reading: "28.4", avg15m: "28.3", delta15m: 0.1, unit: "°C", nominalRange: "20.0 - 32.0", status: "Online", lastSync: "1 min ago" },
  { id: "SNS-TM-002", type: "Temperature", plant: "STP Faridabad 03", reading: "27.1", avg15m: "27.2", delta15m: -0.1, unit: "°C", nominalRange: "20.0 - 32.0", status: "Online", lastSync: "2 min ago" },
  { id: "SNS-TS-001", type: "TSS", plant: "STP Delhi 06", reading: "18.5", avg15m: "18.8", delta15m: -0.3, unit: "mg/L", nominalRange: "< 30.0", status: "Online", lastSync: "45 sec ago" },
  { id: "SNS-TS-002", type: "TSS", plant: "STP Noida 04", reading: "22.3", avg15m: "22.5", delta15m: -0.2, unit: "mg/L", nominalRange: "< 30.0", status: "Offline", lastSync: "5 hrs ago" },
  { id: "SNS-DO-003", type: "DO", plant: "STP Gurugram 03", reading: "7.1", avg15m: "7.0", delta15m: 0.1, unit: "mg/L", nominalRange: "4.0 - 8.0", status: "Online", lastSync: "30 sec ago" },
  { id: "SNS-PH-004", type: "pH", plant: "STP Ghaziabad 02", reading: "7.0", avg15m: "7.0", delta15m: 0.0, unit: "pH", nominalRange: "6.5 - 8.5", status: "Online", lastSync: "1 min ago" },
];

const typeFilters: SensorType[] = ["All", "DO", "pH", "Turbidity", "Flow", "Temperature", "TSS"];

const statusColors: Record<SensorRow["status"], { badge: string; dot: string }> = {
  Online: { badge: "bg-emerald-50 text-emerald-700", dot: "bg-emerald-500" },
  Offline: { badge: "bg-red-50 text-red-600", dot: "bg-red-500" },
  Maintenance: { badge: "bg-amber-50 text-amber-700", dot: "bg-amber-400" },
};

export function SensorsTable() {
  const [active, setActive] = useState<SensorType>("All");
  const [displayMode, setDisplayMode] = useState<"15mAvg" | "instant">("15mAvg");

  const rows = active === "All" ? sensorData : sensorData.filter((r) => r.type === active);

  return (
    <Card className="overflow-hidden p-0">
      {/* 15-Minute Avg Mode Header Banner */}
      <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
            <Radio size={16} />
          </span>
          <div>
            <h4 className="text-sm font-semibold text-ink">Site Engineer Telemetry Analysis</h4>
            <p className="text-xs text-slate-500">
              15-Minute rolling time windows filter out transient sensor noise and process fluctuations
            </p>
          </div>
        </div>

        {/* Mode Selector */}
        <div className="flex gap-1 rounded-xl bg-slate-200/60 p-1 self-start sm:self-auto">
          <button
            onClick={() => setDisplayMode("15mAvg")}
            className={cn(
              "rounded-lg px-3 py-1 text-xs font-semibold transition",
              displayMode === "15mAvg" ? "bg-white text-indigo-700 shadow-sm" : "text-slate-600 hover:text-ink"
            )}
          >
            15-Min Moving Avg (Active)
          </button>
          <button
            onClick={() => setDisplayMode("instant")}
            className={cn(
              "rounded-lg px-3 py-1 text-xs font-medium transition",
              displayMode === "instant" ? "bg-white text-ink shadow-sm" : "text-slate-600 hover:text-ink"
            )}
          >
            Raw Instantaneous Readings
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-1 border-b border-slate-100 px-6 pt-3 pb-0">
        {typeFilters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={cn(
              "rounded-t-lg px-3.5 py-2 text-xs font-medium transition",
              active === f ? "border-b-2 border-brand text-brand font-semibold" : "text-slate-500 hover:text-ink"
            )}
          >
            {f}
            <span
              className={cn(
                "ml-1.5 inline-flex h-4 min-w-[18px] items-center justify-center rounded-full px-1 text-[10px] font-medium",
                active === f ? "bg-brand/10 text-brand" : "bg-slate-100 text-slate-500"
              )}
            >
              {f === "All" ? sensorData.length : sensorData.filter((r) => r.type === f).length}
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="border-b border-slate-100 uppercase tracking-wider text-slate-400 font-medium">
              <th className="px-6 py-3">Sensor ID</th>
              <th className="px-6 py-3">Parameter</th>
              <th className="px-6 py-3">Plant Location</th>
              <th className="px-6 py-3 text-right">
                {displayMode === "15mAvg" ? "15-Min Moving Avg" : "Raw Reading"}
              </th>
              {displayMode === "15mAvg" && (
                <>
                  <th className="px-6 py-3 text-center">15m Trend</th>
                  <th className="px-6 py-3 text-right">Instantaneous</th>
                </>
              )}
              <th className="px-6 py-3">Unit</th>
              <th className="px-6 py-3">Nominal Band</th>
              <th className="px-6 py-3">Probe Status</th>
              <th className="px-6 py-3">Telemetry Ping</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => {
              const sc = statusColors[row.status];
              const isUp = row.delta15m > 0;
              const isFlat = row.delta15m === 0;

              return (
                <tr key={row.id} className="transition hover:bg-slate-50/60">
                  <td className="whitespace-nowrap px-6 py-3 font-mono text-[11px] text-slate-500">{row.id}</td>
                  <td className="whitespace-nowrap px-6 py-3">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                      {row.type}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-3 font-semibold text-ink">{row.plant}</td>

                  {/* Primary reading column */}
                  <td className="whitespace-nowrap px-6 py-3 text-right font-mono text-sm font-bold text-ink tabular-nums">
                    {displayMode === "15mAvg" ? row.avg15m : row.reading}
                  </td>

                  {displayMode === "15mAvg" && (
                    <>
                      {/* Trend */}
                      <td className="whitespace-nowrap px-6 py-3 text-center">
                        <span
                          className={cn(
                            "inline-flex items-center gap-0.5 font-mono text-[11px] font-semibold",
                            isUp ? "text-emerald-600" : isFlat ? "text-slate-400" : "text-amber-600"
                          )}
                        >
                          {isUp ? <TrendingUp size={13} /> : isFlat ? <Minus size={13} /> : <TrendingDown size={13} />}
                          {isUp ? "+" : ""}{row.delta15m.toFixed(1)}
                        </span>
                      </td>
                      {/* Instantaneous sub-column */}
                      <td className="whitespace-nowrap px-6 py-3 text-right font-mono text-[11px] text-slate-500 tabular-nums">
                        {row.reading}
                      </td>
                    </>
                  )}

                  <td className="whitespace-nowrap px-6 py-3 text-slate-500 font-mono">{row.unit}</td>
                  <td className="whitespace-nowrap px-6 py-3 text-slate-500 font-mono">{row.nominalRange}</td>
                  <td className="whitespace-nowrap px-6 py-3">
                    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium", sc.badge)}>
                      <span className={cn("h-1.5 w-1.5 rounded-full", sc.dot)} />
                      {row.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-6 py-3 text-slate-400 font-mono text-[11px]">{row.lastSync}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-slate-100 px-6 py-3 text-xs text-slate-500">
        <span>Showing {rows.length} of {sensorData.length} active sensor probes</span>
        <span>15-Minute moving average calculated over last 30 telemetry points</span>
      </div>
    </Card>
  );
}
