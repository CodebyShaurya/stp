"use client";

import { useState } from "react";
import { Search, Download, FileSpreadsheet, CheckCircle2, Clock } from "lucide-react";
import { Card, IconTile } from "@/components/ui/Card";
import type { DataEntryRecord } from "./DataEntryForm";
import { cn } from "@/lib/utils";

export function DataEntryTable({ entries }: { entries: DataEntryRecord[] }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"All" | "Verified" | "Pending Review">("All");

  const filtered = entries.filter((e) => {
    const matchStatus = filter === "All" || e.status === filter;
    const matchSearch =
      search === "" ||
      e.plant.toLowerCase().includes(search.toLowerCase()) ||
      e.id.toLowerCase().includes(search.toLowerCase()) ||
      e.loggedBy.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <IconTile icon={FileSpreadsheet} />
          <div>
            <h3 className="text-base font-semibold text-ink">Historical Manual Data Entries</h3>
            <p className="text-xs text-slate-500">Audit-ready operational logs and lab records</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search entries or plants..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-xl border border-slate-200 bg-canvas py-1.5 pl-8 pr-3 text-xs text-ink outline-none focus:border-brand"
            />
          </div>
          <button
            onClick={() => alert("Exporting manual logs to Excel/CSV...")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition"
          >
            <Download size={13} /> Export CSV
          </button>
        </div>
      </div>

      <div className="flex gap-1.5 rounded-xl bg-canvas p-1 self-start">
        {(["All", "Verified", "Pending Review"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={cn(
              "rounded-lg px-3 py-1 text-xs font-medium transition",
              filter === tab ? "bg-white text-ink shadow-sm" : "text-slate-500 hover:text-ink"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto -mx-5 px-5">
        <table className="w-full min-w-[850px] text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 uppercase tracking-wider text-slate-400 font-medium">
              <th className="pb-2.5 pr-4">Log ID</th>
              <th className="pb-2.5 pr-4">Plant</th>
              <th className="pb-2.5 pr-4">Shift & Date</th>
              <th className="pb-2.5 pr-4 text-right">BOD (mg/L)</th>
              <th className="pb-2.5 pr-4 text-right">COD (mg/L)</th>
              <th className="pb-2.5 pr-4 text-right">TSS (mg/L)</th>
              <th className="pb-2.5 pr-4 text-right">Residual Cl₂</th>
              <th className="pb-2.5 pr-4">Dosage Consumed</th>
              <th className="pb-2.5 pr-4">Logged By</th>
              <th className="pb-2.5 text-right">Audit Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((row) => (
              <tr key={row.id} className="group hover:bg-canvas/60 transition">
                <td className="py-2.5 pr-4 font-mono font-medium text-slate-600">{row.id}</td>
                <td className="py-2.5 pr-4 font-semibold text-ink whitespace-nowrap">{row.plant}</td>
                <td className="py-2.5 pr-4 text-slate-500 whitespace-nowrap">
                  <span>{row.date}</span> • <span className="text-slate-400">{row.shift}</span>
                </td>
                <td className="py-2.5 pr-4 text-right font-mono font-medium text-ink">{row.bod}</td>
                <td className="py-2.5 pr-4 text-right font-mono font-medium text-ink">{row.cod}</td>
                <td className="py-2.5 pr-4 text-right font-mono font-medium text-ink">{row.tss}</td>
                <td className="py-2.5 pr-4 text-right font-mono font-medium text-ink">{row.chlorine}</td>
                <td className="py-2.5 pr-4 text-slate-600 whitespace-nowrap">{row.chemicalUsed}</td>
                <td className="py-2.5 pr-4 text-slate-500 whitespace-nowrap">{row.loggedBy}</td>
                <td className="py-2.5 text-right whitespace-nowrap">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
                      row.status === "Verified"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    )}
                  >
                    {row.status === "Verified" ? <CheckCircle2 size={11} /> : <Clock size={11} />}
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
