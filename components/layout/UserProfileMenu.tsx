"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, LogOut, Settings, Shield, Wrench, Check } from "lucide-react";
import { useSession, APP_USERS } from "@/lib/session";
import { useDismiss } from "@/lib/useDismiss";
import { cn } from "@/lib/utils";

export function UserProfileMenu() {
  const [open, setOpen] = useState(false);
  const { user, switchUser, logout } = useSession();
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Open profile menu"
        className="flex h-14 items-center gap-3 rounded-full bg-ink pl-2 pr-4 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-chip text-sm font-semibold text-ink">
          {user.initials}
        </span>
        <div className="hidden text-left sm:block">
          <span className="block text-sm font-medium leading-none">{user.name}</span>
          <span className="mt-0.5 block text-[10px] text-slate-300">{user.roleLabel}</span>
        </div>
        <ChevronDown size={16} aria-hidden="true" />
      </button>

      {open && (
        <div className="absolute right-0 z-40 mt-3 w-72 rounded-card border border-slate-200/60 bg-white p-3 shadow-lg">
          <div className="px-3 py-2 border-b border-slate-100 pb-3">
            <p className="text-sm font-semibold text-ink">{user.name}</p>
            <p className="text-xs text-slate-500 font-mono">{user.email}</p>
            <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-brand/10 px-2 py-0.5 text-[11px] font-medium text-brand">
              {user.roleLabel}
            </span>
          </div>

          {/* Quick User Switcher */}
          <div className="py-2 border-b border-slate-100">
            <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Switch Active Role
            </p>
            <div className="mt-1.5 space-y-1">
              <button
                onClick={() => {
                  switchUser("admin");
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition",
                  user.role === "admin" ? "bg-brand/10 text-brand font-medium" : "text-slate-600 hover:bg-canvas"
                )}
              >
                <div className="flex items-center gap-2">
                  <Shield size={14} className={user.role === "admin" ? "text-brand" : "text-slate-400"} />
                  <div>
                    <p className="font-medium text-ink">Admin Account</p>
                    <p className="text-[10px] text-slate-400">{APP_USERS.admin.email}</p>
                  </div>
                </div>
                {user.role === "admin" && <Check size={14} className="text-brand" />}
              </button>

              <button
                onClick={() => {
                  switchUser("engineer");
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition",
                  user.role === "engineer" ? "bg-brand/10 text-brand font-medium" : "text-slate-600 hover:bg-canvas"
                )}
              >
                <div className="flex items-center gap-2">
                  <Wrench size={14} className={user.role === "engineer" ? "text-brand" : "text-slate-400"} />
                  <div>
                    <p className="font-medium text-ink">Site Engineer Account</p>
                    <p className="text-[10px] text-slate-400">{APP_USERS.engineer.email}</p>
                  </div>
                </div>
                {user.role === "engineer" && <Check size={14} className="text-brand" />}
              </button>
            </div>
          </div>

          <div className="pt-2 space-y-1">
            <Link
              href="/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-ink hover:bg-canvas"
            >
              <Settings size={15} aria-hidden="true" />
              Settings
            </Link>
            <button
              onClick={() => {
                setOpen(false);
                logout();
              }}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 text-left transition"
            >
              <LogOut size={15} aria-hidden="true" />
              Log out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
