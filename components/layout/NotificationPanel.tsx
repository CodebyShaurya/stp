"use client";
import { useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { alerts } from "@/data/dashboard";
import { useDismiss } from "@/lib/useDismiss";

export function NotificationPanel() {
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(5);
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-label={`Notifications, ${unread} unread`} aria-expanded={open}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white text-ink shadow-sm hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand">
        <Bell size={22} aria-hidden="true" />
        {unread > 0 && <span className="absolute right-3 top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-semibold text-white">{unread}</span>}
      </button>
      {open && (
        <div className="absolute right-0 z-40 mt-3 w-80 rounded-card border border-slate-200/60 bg-white p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-medium">Notifications</h2>
            <button onClick={() => setUnread(0)} className="text-xs font-medium text-brand-dark hover:underline">Mark all read</button>
          </div>
          <ul className="mt-3 divide-y divide-slate-100">
            {alerts.slice(0, 3).map((a) => (
              <li key={a.id} className="py-3">
                <StatusBadge severity={a.severity} />
                <p className="mt-1.5 text-sm text-ink">{a.description}</p>
                <p className="text-xs text-slate-500">{a.plant} - {a.time}</p>
              </li>
            ))}
          </ul>
          <Link href="/alerts" onClick={() => setOpen(false)} className="mt-2 block text-sm font-medium text-brand-dark hover:underline">View all notifications</Link>
        </div>
      )}
    </div>
  );
}
