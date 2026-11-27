"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Gauge, TrendingDown, TrendingUp } from "lucide-react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, IconTile } from "@/components/ui/Card";
import { performanceData } from "@/data/dashboard";
import { chartColors } from "@/lib/theme";
import { cn } from "@/lib/utils";
import type { Range } from "@/types";

const ranges: Range[] = ["24H", "7D", "30D"];

export function PerformanceChart() {
  const [range, setRange] = useState<Range>("7D");
  const data = performanceData[range];
  const avg = data.reduce((s, d) => s + d.value, 0) / data.length;
  const delta = data[data.length - 1].value - data[0].value;
  const up = delta >= 0;
  const Trend = up ? TrendingUp : TrendingDown;

  return (
    <Card className="flex flex-col">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <IconTile icon={Gauge} />
          <h3 className="text-lg font-medium text-ink">Plant Performance</h3>
        </div>
        <div role="tablist" aria-label="Time range" className="flex gap-1 rounded-full bg-canvas p-1">
          {ranges.map((r) => (
            <button key={r} role="tab" aria-selected={range === r} onClick={() => setRange(r)}
              className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand", range === r ? "bg-white text-ink shadow-sm" : "text-slate-500 hover:text-ink")}>
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3.5 flex items-end justify-between">
        <div>
          <p className="text-5xl font-semibold tracking-tight text-ink">{avg.toFixed(1)}<span className="text-lg font-normal text-slate-400">%</span></p>
          <p className="mt-1 text-xs text-slate-500">Average treatment efficiency</p>
        </div>
        <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium", up ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600")}>
          <Trend size={13} aria-hidden="true" />{up ? "+" : ""}{delta.toFixed(1)} pts
        </span>
      </div>
      <div className="mt-3.5 h-40 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -24 }}>
            <CartesianGrid vertical={false} stroke={chartColors.grid} />
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: chartColors.axis }} tickLine={false} axisLine={false} interval="preserveStartEnd" minTickGap={24} />
            <YAxis domain={[90, 100]} tick={{ fontSize: 11, fill: chartColors.axis }} tickLine={false} axisLine={false} />
            <Tooltip formatter={(v: number) => [`${v}%`, "Efficiency"]} />
            <Line type="monotone" dataKey="value" stroke={chartColors.line} strokeWidth={3} dot={false} activeDot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <Link href="/analytics" className="mt-3.5 inline-flex items-center gap-2 self-start text-xs font-medium text-brand-dark hover:underline">
        Detailed analytics <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </Card>
  );
}
