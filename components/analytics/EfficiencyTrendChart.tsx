"use client";

import { useState } from "react";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { LineChart as LineChartIcon } from "lucide-react";
import { Card, IconTile } from "@/components/ui/Card";
import { efficiencyTrend, type EfficiencyRange } from "@/data/analytics";
import { chartColors } from "@/lib/theme";
import { cn } from "@/lib/utils";

const ranges: { key: EfficiencyRange; label: string }[] = [
  { key: "7D", label: "7 Days" },
  { key: "30D", label: "30 Days" },
  { key: "90D", label: "90 Days" },
];

export function EfficiencyTrendChart() {
  const [range, setRange] = useState<EfficiencyRange>("30D");
  const data = efficiencyTrend[range];
  const avg = (data.reduce((acc, d) => acc + d.value, 0) / data.length).toFixed(1);
  const min = Math.min(...data.map((d) => d.value)).toFixed(1);
  const max = Math.max(...data.map((d) => d.value)).toFixed(1);

  return (
    <Card className="flex flex-col">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <IconTile icon={LineChartIcon} />
          <div>
            <h3 className="text-lg font-medium text-ink">Treatment Efficiency Trend</h3>
            <p className="text-xs text-slate-500">Historical plant performance and biochemical conversion</p>
          </div>
        </div>
        <div role="tablist" aria-label="Time range" className="flex gap-1 self-start rounded-full bg-canvas p-1 sm:self-auto">
          {ranges.map((r) => (
            <button
              key={r.key}
              role="tab"
              aria-selected={range === r.key}
              onClick={() => setRange(r.key)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                range === r.key ? "bg-white text-ink shadow-sm" : "text-slate-500 hover:text-ink"
              )}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 rounded-2xl bg-canvas p-3">
        <div>
          <p className="text-[11px] font-medium text-slate-500">Average Efficiency</p>
          <p className="text-xl font-semibold text-ink">{avg}%</p>
        </div>
        <div>
          <p className="text-[11px] font-medium text-slate-500">Peak Performance</p>
          <p className="text-xl font-semibold text-emerald-600">{max}%</p>
        </div>
        <div>
          <p className="text-[11px] font-medium text-slate-500">Lowest Dip</p>
          <p className="text-xl font-semibold text-amber-600">{min}%</p>
        </div>
      </div>

      <div className="mt-5 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
            <CartesianGrid vertical={false} stroke={chartColors.grid} />
            <XAxis dataKey="label" tick={{ fontSize: 11, fill: chartColors.axis }} tickLine={false} axisLine={false} minTickGap={24} />
            <YAxis domain={[88, 100]} tick={{ fontSize: 11, fill: chartColors.axis }} tickLine={false} axisLine={false} />
            <Tooltip
              formatter={(v: number) => [`${v}%`, "Efficiency"]}
              contentStyle={{ borderRadius: "12px", border: "1px solid #E2E8F0", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke={chartColors.line}
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, fill: chartColors.line, stroke: "#fff", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
