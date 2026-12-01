"use client";

import { useState } from "react";
import { PlusCircle, CheckCircle2, FileSpreadsheet, RotateCcw } from "lucide-react";
import { Card, IconTile } from "@/components/ui/Card";
import { plants } from "@/data/plants";

export interface DataEntryRecord {
  id: string;
  plant: string;
  date: string;
  shift: string;
  bod: number;
  cod: number;
  tss: number;
  chlorine: number;
  chemicalUsed: string;
  loggedBy: string;
  status: "Verified" | "Pending Review";
}

export const initialEntries: DataEntryRecord[] = [
  { id: "LOG-2026-118", plant: "STP Delhi 01", date: "2026-11-28", shift: "Morning Shift (A)", bod: 9.8, cod: 42.1, tss: 18.5, chlorine: 1.2, chemicalUsed: "Alum 40kg", loggedBy: "Aarav Sharma (Admin)", status: "Verified" },
  { id: "LOG-2026-117", plant: "STP Noida 02", date: "2026-11-28", shift: "Morning Shift (A)", bod: 11.2, cod: 48.0, tss: 22.1, chlorine: 0.9, chemicalUsed: "Polymer 15kg", loggedBy: "Aarav Sharma (Admin)", status: "Verified" },
  { id: "LOG-2026-116", plant: "STP Gurugram 04", date: "2026-11-28", shift: "Morning Shift (A)", bod: 14.5, cod: 56.4, tss: 28.0, chlorine: 0.7, chemicalUsed: "Alum 55kg", loggedBy: "Ramesh Lab Chemist", status: "Pending Review" },
  { id: "LOG-2026-115", plant: "STP Faridabad 01", date: "2026-11-27", shift: "Night Shift (C)", bod: 8.9, cod: 39.5, tss: 16.2, chlorine: 1.4, chemicalUsed: "Chlorine 30L", loggedBy: "Sunita Devi", status: "Verified" },
  { id: "LOG-2026-114", plant: "STP Ghaziabad 01", date: "2026-11-27", shift: "Evening Shift (B)", bod: 10.4, cod: 44.8, tss: 19.8, chlorine: 1.1, chemicalUsed: "PAC 25kg", loggedBy: "Amit Singh", status: "Verified" },
  { id: "LOG-2026-113", plant: "STP Delhi 03", date: "2026-11-27", shift: "Evening Shift (B)", bod: 13.1, cod: 51.2, tss: 24.3, chlorine: 0.8, chemicalUsed: "Alum 35kg", loggedBy: "Aarav Sharma (Admin)", status: "Pending Review" },
];

export function DataEntryForm({ onAddEntry }: { onAddEntry: (entry: DataEntryRecord) => void }) {
  const [plant, setPlant] = useState(plants[0]?.name ?? "STP Delhi 01");
  const [shift, setShift] = useState("Morning Shift (A)");
  const [bod, setBod] = useState("9.5");
  const [cod, setCod] = useState("41.0");
  const [tss, setTss] = useState("17.8");
  const [chlorine, setChlorine] = useState("1.2");
  const [chemical, setChemical] = useState("Alum 45kg");
  const [notes, setNotes] = useState("");
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecord: DataEntryRecord = {
      id: `LOG-2026-${Math.floor(120 + Math.random() * 800)}`,
      plant,
      date: new Date().toISOString().split("T")[0],
      shift,
      bod: parseFloat(bod) || 10.0,
      cod: parseFloat(cod) || 45.0,
      tss: parseFloat(tss) || 20.0,
      chlorine: parseFloat(chlorine) || 1.0,
      chemicalUsed: chemical,
      loggedBy: "Aarav Sharma (Admin)",
      status: "Verified",
    };

    onAddEntry(newRecord);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <IconTile icon={FileSpreadsheet} className="bg-emerald-50 text-emerald-600" />
          <div>
            <h3 className="text-base font-semibold text-ink">New Manual Plant Log Entry</h3>
            <p className="text-xs text-slate-500">Record off-line lab test assays, dosage, and regulatory data</p>
          </div>
        </div>
        {savedSuccess && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 animate-fade-in">
            <CheckCircle2 size={14} /> Entry Saved to Master Ledger!
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 pt-1 text-xs">
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className="block text-slate-500 mb-1 font-medium">Select STP Location</label>
            <select
              value={plant}
              onChange={(e) => setPlant(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-canvas px-3 py-2 text-ink outline-none focus:border-brand"
            >
              {plants.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name} ({p.id})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-500 mb-1 font-medium">Duty Shift</label>
            <select
              value={shift}
              onChange={(e) => setShift(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-canvas px-3 py-2 text-ink outline-none focus:border-brand"
            >
              <option>Morning Shift (A) • 06:00 - 14:00</option>
              <option>Evening Shift (B) • 14:00 - 22:00</option>
              <option>Night Shift (C) • 22:00 - 06:00</option>
              <option>General Shift • 09:00 - 17:30</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-500 mb-1 font-medium">Chemical Dosage Consumed</label>
            <input
              type="text"
              value={chemical}
              onChange={(e) => setChemical(e.target.value)}
              placeholder="e.g. Alum 50kg, Chlorine 20L"
              className="w-full rounded-xl border border-slate-200 bg-canvas px-3 py-2 text-ink outline-none focus:border-brand"
            />
          </div>
        </div>

        {/* Lab Parameters */}
        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
            Water Quality Lab Test Results (CPCB Compliance Parameters)
          </p>
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-4">
            <div>
              <label className="block text-[11px] text-slate-500 mb-1">
                BOD (Effluent) <span className="text-slate-400">mg/L</span>
              </label>
              <input
                type="number"
                step="0.1"
                value={bod}
                onChange={(e) => setBod(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-mono font-medium text-ink outline-none focus:border-brand"
              />
              <span className="text-[10px] text-slate-400 mt-0.5 block">Limit: &lt;10 mg/L</span>
            </div>

            <div>
              <label className="block text-[11px] text-slate-500 mb-1">
                COD (Effluent) <span className="text-slate-400">mg/L</span>
              </label>
              <input
                type="number"
                step="0.1"
                value={cod}
                onChange={(e) => setCod(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-mono font-medium text-ink outline-none focus:border-brand"
              />
              <span className="text-[10px] text-slate-400 mt-0.5 block">Limit: &lt;50 mg/L</span>
            </div>

            <div>
              <label className="block text-[11px] text-slate-500 mb-1">
                TSS (Total Solids) <span className="text-slate-400">mg/L</span>
              </label>
              <input
                type="number"
                step="0.1"
                value={tss}
                onChange={(e) => setTss(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-mono font-medium text-ink outline-none focus:border-brand"
              />
              <span className="text-[10px] text-slate-400 mt-0.5 block">Limit: &lt;30 mg/L</span>
            </div>

            <div>
              <label className="block text-[11px] text-slate-500 mb-1">
                Residual Cl₂ <span className="text-slate-400">mg/L</span>
              </label>
              <input
                type="number"
                step="0.1"
                value={chlorine}
                onChange={(e) => setChlorine(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-mono font-medium text-ink outline-none focus:border-brand"
              />
              <span className="text-[10px] text-slate-400 mt-0.5 block">Range: 0.5 - 2.0</span>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-slate-500 mb-1 font-medium">Remarks & Clarifier Visual Inspection</label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g. Aeration basin foaming normal, MLSS color healthy brownish floc."
            className="w-full rounded-xl border border-slate-200 bg-canvas px-3 py-2 text-ink outline-none focus:border-brand"
          />
        </div>

        <div className="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              setBod("9.5");
              setCod("41.0");
              setTss("17.8");
              setChlorine("1.2");
              setNotes("");
            }}
            className="inline-flex items-center gap-1 rounded-full bg-canvas px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-200 transition"
          >
            <RotateCcw size={13} /> Reset Form
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2 text-xs font-medium text-white hover:bg-brand-dark transition shadow-sm"
          >
            <PlusCircle size={14} /> Submit & Validate Entry
          </button>
        </div>
      </form>
    </Card>
  );
}
