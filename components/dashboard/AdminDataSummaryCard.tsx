import Link from "next/link";
import { FileSpreadsheet, ArrowRight, CheckCircle2, PlusCircle, Database } from "lucide-react";
import { Card, IconTile } from "@/components/ui/Card";

export function AdminDataSummaryCard() {
  return (
    <section className="flex flex-col justify-between gap-5 rounded-hero bg-slate-900 p-6 text-white shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-chip">
            <Database size={13} /> Admin Operations Hub
          </span>
          <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight">Manual Data Entry & Logs</h2>
          <p className="mt-1 text-xs text-white/70">
            Record off-line lab test results, chemical consumption, and compliance data sheets.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl bg-white/5 p-3 border border-white/10">
          <p className="text-[11px] text-white/60">Entries Logged Today</p>
          <p className="text-2xl font-semibold text-white">18</p>
          <p className="text-[10px] text-emerald-400 mt-0.5">All validated by lab</p>
        </div>
        <div className="rounded-2xl bg-white/5 p-3 border border-white/10">
          <p className="text-[11px] text-white/60">Pending Sign-off</p>
          <p className="text-2xl font-semibold text-amber-300">3</p>
          <p className="text-[10px] text-white/60 mt-0.5">Requires audit review</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <Link
          href="/data-entry"
          className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-xs font-medium text-white transition hover:bg-brand-dark shadow-sm"
        >
          <PlusCircle size={14} /> New Data Entry
        </Link>
        <Link
          href="/locations"
          className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/20 transition"
        >
          Locations & Gateways <ArrowRight size={13} />
        </Link>
      </div>
    </section>
  );
}

export function AdminRecentEntriesCard() {
  const recentLogs = [
    { plant: "STP Delhi 01", test: "BOD / COD Lab Analysis", value: "12.4 mg/L", user: "Lab Chemist", time: "25 min ago" },
    { plant: "STP Noida 02", test: "Alum Coagulant Dosing", value: "45 kg", user: "Operator", time: "1 hr ago" },
    { plant: "STP Gurugram 04", test: "Sludge Dewatering Cake", value: "1.8 Tons", user: "Duty Supervisor", time: "2 hr ago" },
    { plant: "STP Faridabad 01", test: "Effluent Fecal Coliform", value: "Pass (<230)", user: "Quality Auditor", time: "3 hr ago" },
  ];

  return (
    <Card className="flex flex-col">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <IconTile icon={FileSpreadsheet} />
          <div>
            <h3 className="text-lg font-medium text-ink">Recent Data Entries</h3>
            <p className="text-xs text-slate-500">Manual log entries and quality checks</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
          <CheckCircle2 size={12} /> Live Ledger
        </span>
      </div>

      <ul className="mt-4 flex-1 divide-y divide-slate-100">
        {recentLogs.map((log, i) => (
          <li key={i} className="py-2.5 first:pt-0">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-ink">{log.plant}</p>
              <span className="font-mono text-xs font-semibold text-brand-dark bg-slate-50 px-2 py-0.5 rounded">
                {log.value}
              </span>
            </div>
            <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
              <span>{log.test}</span>
              <span>{log.time}</span>
            </div>
          </li>
        ))}
      </ul>

      <Link
        href="/data-entry"
        className="mt-3.5 inline-flex items-center gap-1.5 self-start text-xs font-medium text-brand-dark hover:underline"
      >
        Open Data Entry Portal <ArrowRight size={13} />
      </Link>
    </Card>
  );
}
