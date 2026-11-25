"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronDown, LogOut, Settings } from "lucide-react";
import { currentUser } from "@/lib/session";
import { useDismiss } from "@/lib/useDismiss";

export function UserProfileMenu() {
  const [open, setOpen] = useState(false);
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="Open profile menu"
        className="flex h-14 items-center gap-3 rounded-full bg-ink pl-2 pr-4 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-chip text-sm font-semibold text-ink">{currentUser.initials}</span>
        <span className="hidden text-sm font-medium sm:block">{currentUser.name}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      {open && (
        <div className="absolute right-0 z-40 mt-3 w-64 rounded-card border border-slate-200/60 bg-white p-3 shadow-lg">
          <div className="px-3 py-2">
            <p className="text-sm font-medium text-ink">{currentUser.name}</p>
            <p className="text-xs text-slate-500">{currentUser.roleLabel}</p>
          </div>
          <Link href="/settings" onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-ink hover:bg-canvas"><Settings size={16} aria-hidden="true" />Settings</Link>
          <Link href="/login" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-red-600 hover:bg-red-50"><LogOut size={16} aria-hidden="true" />Log out</Link>
        </div>
      )}
    </div>
  );
}
