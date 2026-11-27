import type { Metadata } from "next";
import Link from "next/link";
import { Droplets, ShieldCheck, ArrowRight, Lock, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to the STP Monitor smart water treatment platform.",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas p-4">
      <div className="w-full max-w-md rounded-hero border border-slate-200/60 bg-white p-8 shadow-sm">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white shadow-sm">
            <Droplets size={28} aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-ink">STP Monitor</h1>
          <p className="mt-1 text-xs text-slate-500">Smart Sewage Treatment Plant Telemetry Platform</p>
        </div>

        <form className="mt-6 space-y-4" action="/dashboard">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Work Email</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                defaultValue="shaurya@stpmonitor.in"
                className="w-full rounded-2xl border border-slate-200 bg-canvas py-2.5 pl-10 pr-4 text-xs text-ink outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                placeholder="name@organization.gov.in"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                defaultValue="••••••••••••"
                className="w-full rounded-2xl border border-slate-200 bg-canvas py-2.5 pl-10 pr-4 text-xs text-ink outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-1.5 text-slate-600 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded border-slate-300 text-brand" />
              Remember device
            </label>
            <span className="text-brand text-xs font-medium hover:underline cursor-pointer">Forgot password?</span>
          </div>

          <Link
            href="/dashboard"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-brand py-3 text-sm font-medium text-white shadow-sm transition hover:bg-brand-dark"
          >
            Sign In to Dashboard <ArrowRight size={16} />
          </Link>
        </form>

        <div className="mt-6 flex items-center justify-center gap-2 border-t border-slate-100 pt-4 text-[11px] text-slate-400">
          <ShieldCheck size={14} className="text-emerald-500" />
          <span>256-Bit TLS Encrypted • CPCB Compliant Access</span>
        </div>
      </div>
    </div>
  );
}
