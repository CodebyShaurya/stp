"use client";
import { useState } from "react";
import { healthByPeriod } from "@/data/dashboard";
import { plants, statusCounts } from "@/data/plants";
import { plantStatusStyles } from "@/lib/theme";
import { cn } from "@/lib/utils";
import type { Period } from "@/types";

const periods: { key: Period; label: string }[] = [
  { key: "D", label: "Daily" }, { key: "W", label: "Weekly" }, { key: "M", label: "Monthly" },
];

function Sparkline({ values }: { values: number[] }) {
  const min = Math.min(...values), max = Math.max(...values);
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * 120},${34 - ((v - min) / (max - min || 1)) * 30}`).join(" ");
  return (
    <svg viewBox="0 0 120 38" className="ml-auto h-9 w-28" role="img" aria-label="Plant health trend">
      <polyline points={pts} className="fill-none stroke-white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PlantHealthCard() {
  const [period, setPeriod] = useState<Period>("D");
  const h = healthByPeriod[period];
  return (
    <section className="flex flex-col justify-between gap-5 rounded-hero bg-brand p-6 text-white">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-medium">Overall Plant Health</h2>
          <p className="mt-1.5 max-w-[12rem] text-xs text-white/80">Each tile is one plant. Keep the grid green.</p>
        </div>
        <div className="grid grid-cols-6 gap-1.5" role="img" aria-label={`${statusCounts.healthy} healthy, ${statusCounts.warning} warning, ${statusCounts.critical} critical plants`}>
          {plants.map((p) => (
            <span key={p.id} title={`${p.name}: ${plantStatusStyles[p.status].label}`} className="flex h-6 w-6 items-center justify-center rounded-lg bg-white">
              <span className={cn("h-2.5 w-2.5 rounded-full", plantStatusStyles[p.status].dot)} />
            </span>
          ))}
        </div>
      </div>
      <ul className="flex flex-wrap gap-2">
        {(["healthy", "warning", "critical"] as const).map((s) => (
          <li key={s} className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm">
            <span className={cn("h-2 w-2 rounded-full", plantStatusStyles[s].dot)} />
            {statusCounts[s]} {plantStatusStyles[s].label.toLowerCase()}
          </li>
        ))}
      </ul>
      <div className="flex items-end justify-between gap-4">
        <div role="tablist" aria-label="Health period" className="flex gap-2">
          {periods.map((p) => (
            <button key={p.key} role="tab" aria-selected={period === p.key} aria-label={p.label} onClick={() => setPeriod(p.key)}
              className={cn("h-11 w-11 rounded-full text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white", period === p.key ? "bg-white text-ink" : "bg-white/20 text-white hover:bg-white/30")}>
              {p.key}
            </button>
          ))}
        </div>
        <div className="text-right">
          <Sparkline values={h.trend} />
          <p className="mt-2 text-5xl font-semibold leading-none tracking-tight">{h.score}<span className="text-xl font-normal text-white/75">/100</span></p>
          <p className="mt-1 text-sm text-white/80">{h.caption}</p>
        </div>
      </div>
    </section>
  );
}
