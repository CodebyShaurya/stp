"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Droplets, LifeBuoy, LogOut, Menu, X } from "lucide-react";
import { navGroups } from "@/lib/nav";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";

const Logo = () => (
  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand text-white"><Droplets size={22} aria-hidden="true" /></span>
);

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { user, logout } = useSession();
  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const groups = navGroups
    .map((g) => ({ ...g, items: g.items.filter((i) => i.roles.includes(user.role)) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-24 flex-col items-center bg-white py-6 lg:flex" aria-label="Primary">
        <Link href="/dashboard" aria-label="STP Monitor home"><Logo /></Link>
        <nav className="mt-8 flex flex-1 flex-col items-center gap-3 overflow-y-auto">
          {groups.map((g, gi) => (
            <div key={g.title} className="flex flex-col items-center gap-3">
              {gi > 0 && <div className="my-1 h-px w-8 bg-slate-200" />}
              {g.items.map((item) => (
                <Link key={item.href} href={item.href} title={item.label} aria-label={item.label} aria-current={active(item.href) ? "page" : undefined}
                  className={cn("flex h-12 w-12 items-center justify-center rounded-2xl transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand", active(item.href) ? "bg-brand text-white" : "text-slate-500 hover:bg-canvas hover:text-ink")}>
                  <item.icon size={22} aria-hidden="true" />
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="flex flex-col items-center gap-3">
          <Link href="/support" title="Help / Support" aria-label="Help and support" className="flex h-12 w-12 items-center justify-center rounded-2xl text-slate-500 hover:bg-canvas hover:text-ink"><LifeBuoy size={22} aria-hidden="true" /></Link>
          <button type="button" onClick={() => logout()} title="Log out" aria-label="Log out" className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl text-slate-500 hover:bg-canvas hover:text-ink transition"><LogOut size={22} aria-hidden="true" /></button>
          <span title={`${user.name} (${user.roleLabel})`} className="flex h-11 w-11 items-center justify-center rounded-full bg-chip text-sm font-semibold text-ink">{user.initials}</span>
        </div>
      </aside>

      <button onClick={() => setOpen(true)} aria-label="Open navigation" className="fixed left-4 top-7 z-20 flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm lg:hidden">
        <Menu size={22} aria-hidden="true" />
      </button>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} aria-label="Close navigation" />
          <aside className="absolute inset-y-0 left-0 flex w-72 flex-col overflow-y-auto bg-white p-5" aria-label="Primary">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3"><Logo /><span className="text-lg font-semibold">STP Monitor</span></div>
              <button onClick={() => setOpen(false)} aria-label="Close navigation" className="rounded-xl p-2 hover:bg-canvas"><X size={20} aria-hidden="true" /></button>
            </div>
            <nav className="mt-6 flex-1 space-y-5">
              {groups.map((g) => (
                <div key={g.title}>
                  <p className="px-3 text-xs font-medium text-slate-400">{g.title}</p>
                  <div className="mt-2 space-y-1">
                    {g.items.map((item) => (
                      <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={active(item.href) ? "page" : undefined}
                        className={cn("flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium", active(item.href) ? "bg-brand text-white" : "text-slate-600 hover:bg-canvas")}>
                        <item.icon size={20} aria-hidden="true" />{item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </nav>
            <div className="mt-6 space-y-1 border-t border-slate-100 pt-4">
              <Link href="/support" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-slate-600 hover:bg-canvas"><LifeBuoy size={20} aria-hidden="true" />Help / Support</Link>
              <button type="button" onClick={() => { setOpen(false); logout(); }} className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-slate-600 hover:bg-canvas text-left transition"><LogOut size={20} aria-hidden="true" />Log out</button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
