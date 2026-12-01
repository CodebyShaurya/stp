"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Droplets } from "lucide-react";
import { Card, IconTile } from "@/components/ui/Card";
import { sensorReadings } from "@/data/dashboard";
import { cn } from "@/lib/utils";

const TICKS = 40;

export function SensorReadingCard() {
  const [selected, setSelected] = useState("do");
  const current = sensorReadings.find((s) => s.key === selected) ?? sensorReadings[0];
  const others = sensorReadings.filter((s) => s.key !== current.key);
  const outOfRange = current.value < current.min || current.value > current.max;
  const filled = Math.round((current.value / current.scaleMax) * TICKS);
  const fmt = (v: number) => v.toFixed(current.decimals);

  return (
    <Card className="flex flex-col">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <IconTile icon={Droplets} />
          <div>
            <h3 className="text-lg font-medium text-ink">Sensor Readings</h3>
            <span className="inline-block rounded-full bg-indigo-50 px-2 py-0.2 text-[10px] font-semibold text-indigo-700">
              15-Min Rolling Avg Active
            </span>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Live Stream
        </span>
      </div>
      <p className="mt-3 text-xs text-slate-500">{current.label} / STP Delhi 01 / Updated 2 min ago</p>
      <p className="mt-2 text-5xl font-semibold tracking-tight text-ink">
        {fmt(current.value)}<span className="ml-1 text-lg font-normal text-slate-400">{current.unit}</span>
      </p>
      <div className="mt-4" role="img" aria-label={`${current.label} ${fmt(current.value)} ${current.unit} on a scale of 0 to ${current.scaleMax}`}>
        <div className="flex justify-between text-[11px] text-slate-400"><span>0</span><span>{current.scaleMax}</span></div>
        <div className="mt-1 flex h-12 items-stretch gap-[3px]">
          {Array.from({ length: TICKS }, (_, i) => (
            <span key={i} className={cn("flex-1 rounded-full", i < filled ? (outOfRange ? "bg-amber-400" : "bg-brand") : "bg-slate-200")} />
          ))}
        </div>
        <p className="mt-1.5 text-xs text-slate-500">Configured range {fmt(current.min)} to {fmt(current.max)} {current.unit}</p>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-slate-100 pt-4">
        {others.map((s) => (
          <button key={s.key} onClick={() => setSelected(s.key)} aria-label={`Show ${s.label}`}
            className="rounded-xl p-1 text-left transition hover:bg-canvas focus:outline-none focus-visible:ring-2 focus-visible:ring-brand">
            <span className="text-lg font-medium text-ink">{s.value.toFixed(s.decimals)}</span>
            <span className="ml-1 text-xs text-slate-400">{s.unit}</span>
            <span className="block text-xs text-slate-500">{s.label}</span>
          </button>
        ))}
      </div>
      <Link href="/analytics" className="mt-4 inline-flex items-center gap-2 self-start text-xs font-medium text-brand-dark hover:underline">
        Detailed analytics <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </Card>
  );
}
