"use client";

import { useState } from "react";
import { FileSpreadsheet, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, IconTile } from "@/components/ui/Card";
import { DataEntryForm, initialEntries, type DataEntryRecord } from "@/components/data-entry/DataEntryForm";
import { DataEntryTable } from "@/components/data-entry/DataEntryTable";

export default function DataEntryPage() {
  const [entries, setEntries] = useState<DataEntryRecord[]>(initialEntries);

  const handleAddEntry = (entry: DataEntryRecord) => {
    setEntries((prev) => [entry, ...prev]);
  };

  const totalEntries = entries.length;
  const verifiedCount = entries.filter((e) => e.status === "Verified").length;
  const pendingCount = entries.filter((e) => e.status === "Pending Review").length;

  return (
    <>
      <Header
        title="Manual Data Entry & Off-line Logs"
        subtitle="Record chemical dosing, off-line BOD/COD lab assays, and shift operator reports."
      />
      <main className="space-y-4 px-3.5 pb-9 sm:px-7 max-w-7xl">
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="flex items-center gap-3.5">
            <IconTile icon={FileSpreadsheet} className="bg-sky-50 text-sky-600" />
            <div>
              <p className="text-xs text-slate-500">Total Entries Logged</p>
              <p className="text-2xl font-semibold tracking-tight text-ink">{totalEntries}</p>
              <p className="text-[11px] text-slate-400">Current calendar month</p>
            </div>
          </Card>
          <Card className="flex items-center gap-3.5">
            <IconTile icon={CheckCircle2} className="bg-emerald-50 text-emerald-600" />
            <div>
              <p className="text-xs text-slate-500">Verified & Audited</p>
              <p className="text-2xl font-semibold tracking-tight text-emerald-600">{verifiedCount}</p>
              <p className="text-[11px] text-slate-400">CPCB standards compliant</p>
            </div>
          </Card>
          <Card className="flex items-center gap-3.5">
            <IconTile icon={Clock} className="bg-amber-50 text-amber-700" />
            <div>
              <p className="text-xs text-slate-500">Pending QA Sign-Off</p>
              <p className="text-2xl font-semibold tracking-tight text-amber-600">{pendingCount}</p>
              <p className="text-[11px] text-slate-400">Assigned to quality supervisor</p>
            </div>
          </Card>
        </div>

        {/* New entry form */}
        <DataEntryForm onAddEntry={handleAddEntry} />

        {/* Historical entries table */}
        <DataEntryTable entries={entries} />
      </main>
    </>
  );
}
