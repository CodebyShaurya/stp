"use client";

import { TrendingDown, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { parameterTrends } from "@/data/analytics";
import { cn } from "@/lib/utils";

function MiniSparkline({ data, color }: { data: { value: number }[]; color: string }) {
  const values = data.map((d) => d.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const width = 140;
  const height = 36;

  const points = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * width;
      const y = height - ((v - min) / range) * (height - 8) - 4;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-9 w-full" role="img" aria-label="Trend sparkline">
      <polyline points={points} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ParameterCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {parameterTrends.map((p) => {
        const isUp = p.change >= 0;
        const TrendIcon = isUp ? TrendingUp : TrendingDown;
        return (
          <Card key={p.key} className="flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-slate-500">{p.label}</p>
                <p className="mt-1 text-3xl font-semibold tracking-tight text-ink">
                  {p.currentValue}
                  {p.unit && <span className="ml-1 text-sm font-normal text-slate-400">{p.unit}</span>}
                </p>
              </div>
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                  isUp ? "bg-emerald-50 text-emerald-700" : "bg-sky-50 text-sky-700"
                )}
              >
                <TrendIcon size={12} />
                {isUp ? "+" : ""}{p.change}
              </span>
            </div>

            <div className="mt-4">
              <MiniSparkline data={p.data} color={p.color} />
              <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                <span>7 days ago</span>
                <span>Today</span>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
