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
        <div className="flex items-center gap-3">
          <IconTile icon={Droplets} />
          <h3 className="text-xl font-medium text-ink">Sensor Readings</h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Online
        </span>
      </div>
      <p className="mt-4 text-sm text-slate-500">{current.label} / STP Delhi 01 / Updated 2 min ago</p>
      <p className="mt-3 text-6xl font-semibold tracking-tight text-ink">
        {fmt(current.value)}<span className="ml-1 text-xl font-normal text-slate-400">{current.unit}</span>
      </p>
      <div className="mt-5" role="img" aria-label={`${current.label} ${fmt(current.value)} ${current.unit} on a scale of 0 to ${current.scaleMax}`}>
        <div className="flex justify-between text-xs text-slate-400"><span>0</span><span>{current.scaleMax}</span></div>
        <div className="mt-1 flex h-14 items-stretch gap-[3px]">
          {Array.from({ length: TICKS }, (_, i) => (
            <span key={i} className={cn("flex-1 rounded-full", i < filled ? (outOfRange ? "bg-amber-400" : "bg-brand") : "bg-slate-200")} />
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-500">Configured range {fmt(current.min)} to {fmt(current.max)} {current.unit}</p>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5">
        {others.map((s) => (
          <button key={s.key} onClick={() => setSelected(s.key)} aria-label={`Show ${s.label}`}
            className="rounded-xl p-1 text-left transition hover:bg-canvas focus:outline-none focus-visible:ring-2 focus-visible:ring-brand">
            <span className="text-xl font-medium text-ink">{s.value.toFixed(s.decimals)}</span>
            <span className="ml-1 text-xs text-slate-400">{s.unit}</span>
            <span className="block text-xs text-slate-500">{s.label}</span>
          </button>
        ))}
      </div>
      <Link href="/analytics" className="mt-5 inline-flex items-center gap-2 self-start text-sm font-medium text-brand-dark hover:underline">
        Detailed analytics <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </Card>
  );
}
