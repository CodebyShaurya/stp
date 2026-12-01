"use client";

import { useState } from "react";
import {
  Settings,
  Bell,
  Sliders,
  Database,
  User,
  Shield,
  Save,
  Check,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, IconTile } from "@/components/ui/Card";
import { useSession } from "@/lib/session";
import { cn } from "@/lib/utils";

interface Threshold {
  parameter: string;
  unit: string;
  min: string;
  max: string;
  standard: string;
}

const defaultThresholds: Threshold[] = [
  { parameter: "Dissolved Oxygen (DO)", unit: "mg/L", min: "4.0", max: "8.0", standard: "CPCB Class B" },
  { parameter: "pH Level", unit: "pH", min: "6.5", max: "8.5", standard: "IS 2490 / CPCB" },
  { parameter: "Turbidity", unit: "NTU", min: "0.0", max: "20.0", standard: "CPCB Urban Discharge" },
  { parameter: "Total Suspended Solids (TSS)", unit: "mg/L", min: "0.0", max: "30.0", standard: "NGT Norms 2024" },
  { parameter: "Biochemical Oxygen Demand (BOD)", unit: "mg/L", min: "0.0", max: "10.0", standard: "NGT River Discharge" },
  { parameter: "Chemical Oxygen Demand (COD)", unit: "mg/L", min: "0.0", max: "50.0", standard: "CPCB General Effluent" },
  { parameter: "Daily Inflow Rate", unit: "m³/day", min: "300", max: "700", standard: "Plant Design Spec" },
];

export default function SettingsPage() {
  const { user } = useSession();
  const [saved, setSaved] = useState(false);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(false);
  const [escalationTime, setEscalationTime] = useState("30");
  const [thresholds, setThresholds] = useState(defaultThresholds);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <>
      <Header
        title="System Settings & Thresholds"
        subtitle="Configure platform preferences, notification escalation rules, and parameter thresholds."
      />
      <main className="space-y-4 px-3.5 pb-9 sm:px-7 max-w-7xl">
        {/* Top Action bar */}
        <div className="flex items-center justify-between rounded-card border border-slate-200/60 bg-white p-3.5 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-medium text-slate-600">All configurations synchronized with edge IoT broker</span>
          </div>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            {saved ? (
              <>
                <Check size={14} /> Saved Successfully
              </>
            ) : (
              <>
                <Save size={14} /> Save Changes
              </>
            )}
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Section 1: General Preferences */}
          <Card className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <IconTile icon={Settings} />
              <div>
                <h3 className="text-base font-medium text-ink">Organization & Regional Settings</h3>
                <p className="text-xs text-slate-500">Enterprise workspace defaults and formatting</p>
              </div>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-500">Organization Name</span>
                <span className="font-medium text-ink">Delhi Jal Board / GreenTech STP Utilities</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-500">Time Zone</span>
                <span className="font-mono text-ink">Asia/Kolkata (IST +05:30)</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-500">Date & Timestamp Format</span>
                <span className="font-mono text-ink">DD/MM/YYYY, 24-Hour (HH:mm:ss)</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-500">Default Region</span>
                <span className="font-medium text-ink">National Capital Region (NCR)</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-500">Language</span>
                <span className="font-medium text-ink">English (India)</span>
              </div>
            </div>
          </Card>

          {/* Section 2: Notification Preferences */}
          <Card className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <IconTile icon={Bell} />
              <div>
                <h3 className="text-base font-medium text-ink">Alert Escalation & Dispatch</h3>
                <p className="text-xs text-slate-500">Multi-channel routing for anomaly detection</p>
              </div>
            </div>

            <div className="space-y-3 pt-1 text-xs">
              <div className="flex items-center justify-between rounded-xl bg-canvas p-2.5">
                <div>
                  <p className="font-medium text-ink">Email Notifications</p>
                  <p className="text-[11px] text-slate-500">Dispatch critical & warning alerts to plant managers</p>
                </div>
                <button
                  type="button"
                  onClick={() => setEmailAlerts(!emailAlerts)}
                  className={cn(
                    "rounded-full px-3 py-1 font-semibold text-[11px] transition",
                    emailAlerts ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600"
                  )}
                >
                  {emailAlerts ? "Enabled" : "Disabled"}
                </button>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-canvas p-2.5">
                <div>
                  <p className="font-medium text-ink">SMS Dispatch</p>
                  <p className="text-[11px] text-slate-500">Instant SMS to duty engineers for Critical severity only</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSmsAlerts(!smsAlerts)}
                  className={cn(
                    "rounded-full px-3 py-1 font-semibold text-[11px] transition",
                    smsAlerts ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600"
                  )}
                >
                  {smsAlerts ? "Enabled" : "Disabled"}
                </button>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-canvas p-2.5">
                <div>
                  <p className="font-medium text-ink">Browser Push Notifications</p>
                  <p className="text-[11px] text-slate-500">Real-time alerts while dashboard tab is in background</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPushAlerts(!pushAlerts)}
                  className={cn(
                    "rounded-full px-3 py-1 font-semibold text-[11px] transition",
                    pushAlerts ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600"
                  )}
                >
                  {pushAlerts ? "Enabled" : "Disabled"}
                </button>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-slate-500">Auto-escalation delay:</span>
                <select
                  value={escalationTime}
                  onChange={(e) => setEscalationTime(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-canvas px-2.5 py-1 text-xs font-medium text-ink outline-none"
                >
                  <option value="15">15 Minutes</option>
                  <option value="30">30 Minutes</option>
                  <option value="60">1 Hour</option>
                  <option value="120">2 Hours</option>
                </select>
              </div>
            </div>
          </Card>
        </div>

        {/* Section 3: Sensor Threshold Limits Table */}
        <Card className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <IconTile icon={Sliders} />
              <div>
                <h3 className="text-base font-medium text-ink">Water Quality Sensor Threshold Limits</h3>
                <p className="text-xs text-slate-500">Regulatory standards (CPCB / DPCC / NGT) used for automated alert triggers</p>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto -mx-5 px-5">
            <table className="w-full min-w-[700px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 uppercase tracking-wider text-slate-400 font-medium">
                  <th className="pb-2.5 pr-4">Parameter Name</th>
                  <th className="pb-2.5 pr-4">Unit</th>
                  <th className="pb-2.5 pr-4">Min Safe Limit</th>
                  <th className="pb-2.5 pr-4">Max Safe Limit</th>
                  <th className="pb-2.5 pr-4">Benchmark Standard</th>
                  <th className="pb-2.5 text-right">Alarm Trigger</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {thresholds.map((t, idx) => (
                  <tr key={t.parameter} className="group hover:bg-canvas/60">
                    <td className="py-2.5 pr-4 font-medium text-ink">{t.parameter}</td>
                    <td className="py-2.5 pr-4 font-mono text-slate-500">{t.unit}</td>
                    <td className="py-2.5 pr-4">
                      <input
                        type="text"
                        value={t.min}
                        onChange={(e) => {
                          const updated = [...thresholds];
                          updated[idx].min = e.target.value;
                          setThresholds(updated);
                        }}
                        className="w-16 rounded border border-slate-200 bg-canvas px-2 py-0.5 font-mono text-ink text-center outline-none focus:border-brand"
                      />
                    </td>
                    <td className="py-2.5 pr-4">
                      <input
                        type="text"
                        value={t.max}
                        onChange={(e) => {
                          const updated = [...thresholds];
                          updated[idx].max = e.target.value;
                          setThresholds(updated);
                        }}
                        className="w-16 rounded border border-slate-200 bg-canvas px-2 py-0.5 font-mono text-ink text-center outline-none focus:border-brand"
                      />
                    </td>
                    <td className="py-2.5 pr-4 text-slate-500">{t.standard}</td>
                    <td className="py-2.5 text-right">
                      <span className="inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                        Active & Monitored
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Section 4: Telemetry & Integration */}
          <Card className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <IconTile icon={Database} />
              <div>
                <h3 className="text-base font-medium text-ink">Telemetry & Data Retention</h3>
                <p className="text-xs text-slate-500">IoT stream frequency and archive policies</p>
              </div>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-500">MQTT Broker Host</span>
                <span className="font-mono text-ink">mqtt.iot.stpmonitor.gov.in:8883</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-500">Live Telemetry Ping Frequency</span>
                <span className="font-medium text-ink">Every 30 Seconds</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-500">Active High-Res Retention</span>
                <span className="font-medium text-ink">90 Days (Hot Storage)</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-500">Regulatory Archive Retention</span>
                <span className="font-medium text-ink">7 Years (Cold S3 Glacier)</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-500">Automated Data Backup</span>
                <span className="font-medium text-emerald-600">Daily at 00:00 IST</span>
              </div>
            </div>
          </Card>

          {/* Section 5: Account & Security */}
          <Card className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <IconTile icon={User} />
              <div>
                <h3 className="text-base font-medium text-ink">User Profile & Access</h3>
                <p className="text-xs text-slate-500">Active session credentials and security</p>
              </div>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-500">Current User</span>
                <span className="font-medium text-ink">{user.name}</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-500">Role Assigned</span>
                <span className="inline-flex rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-700">
                  {user.roleLabel}
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-500">Two-Factor Authentication</span>
                <span className="inline-flex items-center gap-1 font-medium text-emerald-600">
                  <Shield size={13} /> Active (TOTP Authenticator)
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-500">Session Auto-Expiry</span>
                <span className="font-medium text-ink">12 Hours Inactivity</span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="text-slate-500">Audit Logging</span>
                <span className="font-medium text-ink">Immutable SHA-256 Ledger</span>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </>
  );
}
