"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { plants } from "@/data/plants";
import { useDismiss } from "@/lib/useDismiss";

export function SearchInput() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));
  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return term ? plants.filter((p) => p.name.toLowerCase().includes(term) || p.id.toLowerCase().includes(term)).slice(0, 6) : [];
  }, [q]);
  return (
    <div ref={ref} className="relative w-full lg:w-80">
      <label className="flex h-14 items-center gap-3 rounded-full bg-white px-5 shadow-sm focus-within:ring-2 focus-within:ring-brand">
        <Search size={18} className="text-slate-400" aria-hidden="true" />
        <input value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)}
          placeholder="Search plants, sensors, equipment..." aria-label="Search plants, sensors, equipment"
          className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-slate-400" />
      </label>
      {open && q.trim() && (
        <ul className="absolute z-40 mt-2 w-full rounded-card border border-slate-200/60 bg-white p-2 shadow-lg">
          {results.length === 0 && <li className="px-3 py-2 text-sm text-slate-500">No plants match "{q}".</li>}
          {results.map((p) => (
            <li key={p.id}>
              <Link href={`/locations?q=${encodeURIComponent(p.id)}`} onClick={() => setOpen(false)} className="flex justify-between rounded-xl px-3 py-2 text-sm hover:bg-canvas">
                <span className="text-ink">{p.name}</span><span className="text-slate-400">{p.id}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
