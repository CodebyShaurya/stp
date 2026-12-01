"use client";

import { useState } from "react";
import { Droplets, Shield, Wrench, ArrowRight, Lock, Mail, CheckCircle2 } from "lucide-react";
import { saveUserSession, APP_USERS } from "@/lib/session";

export default function LoginPage() {
  const [email, setEmail] = useState("admin@stpmonitor.in");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError("");

    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password.trim();

    if (cleanEmail === APP_USERS.admin.email && cleanPass === APP_USERS.admin.password) {
      saveUserSession("admin");
      window.location.href = "/dashboard";
    } else if (cleanEmail === APP_USERS.engineer.email && cleanPass === APP_USERS.engineer.password) {
      saveUserSession("engineer");
      window.location.href = "/dashboard";
    } else {
      setError("Invalid credentials. Please select or enter one of the accounts below.");
    }
  };

  const quickSignIn = (role: "admin" | "engineer") => {
    saveUserSession(role);
    window.location.href = "/dashboard";
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas p-4">
      <div className="w-full max-w-lg space-y-4">
        {/* Main Login Card */}
        <div className="rounded-hero border border-slate-200/60 bg-white p-7 shadow-sm">
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white shadow-sm">
              <Droplets size={24} aria-hidden="true" />
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-ink">STP Monitor</h1>
            <p className="mt-0.5 text-xs text-slate-500">Smart Sewage Treatment Plant Telemetry Platform</p>
          </div>

          <form onSubmit={handleLogin} className="mt-5 space-y-3.5">
            {error && (
              <div className="rounded-xl bg-red-50 p-2.5 text-xs text-red-600 border border-red-200">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Email Address</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-canvas py-2 pl-9 pr-3 text-xs text-ink outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                  placeholder="name@stpmonitor.in"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-canvas py-2 pl-9 pr-3 text-xs text-ink outline-none focus:border-brand focus:ring-1 focus:ring-brand font-mono"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-brand py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-brand-dark"
            >
              Sign In to Platform <ArrowRight size={14} />
            </button>
          </form>
        </div>

        {/* Credentials Cards for the Two Users */}
        <div className="rounded-card border border-slate-200/60 bg-white p-5 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-3">
            Available Role Credentials (Click to Quick-Sign In)
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            {/* Admin User Card */}
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <Shield size={13} />
                  </span>
                  <div>
                    <h3 className="text-xs font-bold text-ink">User 1: Administrator</h3>
                    <p className="text-[10px] text-slate-500">Aarav Sharma</p>
                  </div>
                </div>

                <div className="mt-2 space-y-1 text-[11px] font-mono">
                  <div className="text-slate-600">
                    <span className="text-slate-400 font-sans">User: </span>admin@stpmonitor.in
                  </div>
                  <div className="text-slate-600">
                    <span className="text-slate-400 font-sans">Pass: </span>admin123
                  </div>
                </div>

                <ul className="mt-2 space-y-0.5 text-[10px] text-slate-500">
                  <li>• No sensors menu</li>
                  <li>• Manual Data Entry enabled</li>
                  <li>• Merged Locations & Gateways</li>
                  <li>• No sensors/plant health on home</li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => quickSignIn("admin")}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-ink py-1.5 text-xs font-semibold text-white transition hover:bg-black"
              >
                Sign In as Admin <ArrowRight size={12} />
              </button>
            </div>

            {/* Site Engineer User Card */}
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-100 text-indigo-700">
                    <Wrench size={13} />
                  </span>
                  <div>
                    <h3 className="text-xs font-bold text-ink">User 2: Site Engineer</h3>
                    <p className="text-[10px] text-slate-500">Vikram Singh</p>
                  </div>
                </div>

                <div className="mt-2 space-y-1 text-[11px] font-mono">
                  <div className="text-slate-600">
                    <span className="text-slate-400 font-sans">User: </span>engineer@stpmonitor.in
                  </div>
                  <div className="text-slate-600">
                    <span className="text-slate-400 font-sans">Pass: </span>engineer123
                  </div>
                </div>

                <ul className="mt-2 space-y-0.5 text-[10px] text-slate-500">
                  <li>• No reports access</li>
                  <li>• Sensor focus with 15-min avg</li>
                  <li>• Full telemetry probe streams</li>
                  <li>• Live sensor readings on home</li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => quickSignIn("engineer")}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand py-1.5 text-xs font-semibold text-white transition hover:bg-brand-dark"
              >
                Sign In as Site Engineer <ArrowRight size={12} />
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-slate-400 border-t border-slate-100 pt-2.5">
            <CheckCircle2 size={12} className="text-emerald-500" />
            <span>Login details stored securely in HTTP cookies • Auto-restored on page refresh</span>
          </div>
        </div>
      </div>
    </div>
  );
}
