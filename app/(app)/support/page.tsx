import type { Metadata } from "next";
import { LifeBuoy, Phone, Mail, FileQuestion, BookOpen, ExternalLink, Send } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, IconTile } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Support & Documentation",
  description: "Get technical support, read documentation, and browse troubleshooting guides for STP Monitor.",
};

const faqs = [
  {
    q: "How frequently do IoT gateways transmit sensor telemetry?",
    a: "Standard telemetry packets are transmitted every 30 seconds over MQTT with TLS encryption. Under alert conditions, transmission interval automatically accelerates to 5-second intervals.",
  },
  {
    q: "What should I do if a DO or pH sensor shows 'Offline'?",
    a: "First check the gateway heartbeat in Gateway Management. If the gateway is online, inspect the physical RS485 Modbus terminal wiring and clean the optical probe head as per standard maintenance SOP.",
  },
  {
    q: "How are compliance reports validated against CPCB standards?",
    a: "Every 24 hours, average BOD, COD, TSS, and pH readings are compiled and matched against CPCB effluent discharge thresholds. Certified PDF reports are automatically stamped and submitted.",
  },
  {
    q: "How can I add new operators or technicians to a specific plant?",
    a: "Organization Admins and Regional Managers can provision new users under the Users & Roles panel, assign designated plant scopes, and set role-based permissions.",
  },
];

export default function SupportPage() {
  return (
    <>
      <Header
        title="Support & Knowledge Base"
        subtitle="Technical assistance, operations documentation, and emergency support contacts."
      />
      <main className="space-y-4 px-3.5 pb-9 sm:px-7 max-w-7xl">
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="flex items-center gap-3.5">
            <IconTile icon={Phone} className="bg-emerald-50 text-emerald-600" />
            <div>
              <p className="text-xs text-slate-500">24/7 Operations Hotline</p>
              <p className="text-base font-semibold text-ink">+91 11 2345 6789</p>
              <p className="text-[11px] text-slate-400">Emergency plant control room</p>
            </div>
          </Card>
          <Card className="flex items-center gap-3.5">
            <IconTile icon={Mail} className="bg-sky-50 text-sky-600" />
            <div>
              <p className="text-xs text-slate-500">Technical Support Email</p>
              <p className="text-base font-semibold text-ink">support@stpmonitor.in</p>
              <p className="text-[11px] text-slate-400">Response within 2 hours</p>
            </div>
          </Card>
          <Card className="flex items-center gap-3.5">
            <IconTile icon={BookOpen} className="bg-indigo-50 text-indigo-600" />
            <div>
              <p className="text-xs text-slate-500">Online Documentation</p>
              <p className="text-base font-semibold text-ink">v2.4 Technical Manual</p>
              <p className="text-[11px] text-slate-400">Sensor calibration & APIs</p>
            </div>
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* FAQs */}
          <Card className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <IconTile icon={FileQuestion} />
              <div>
                <h3 className="text-base font-medium text-ink">Frequently Asked Questions</h3>
                <p className="text-xs text-slate-500">Common operational troubleshooting topics</p>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {faqs.map((f, i) => (
                <div key={i} className="py-3 first:pt-1 last:pb-1">
                  <p className="text-xs font-semibold text-ink">{f.q}</p>
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Submit a ticket */}
          <Card className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <IconTile icon={LifeBuoy} />
              <div>
                <h3 className="text-base font-medium text-ink">Submit an Incident Ticket</h3>
                <p className="text-xs text-slate-500">Escalate hardware defects, telemetry errors, or access issues</p>
              </div>
            </div>

            <form className="space-y-3 text-xs" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-slate-500 mb-1">Issue Category</label>
                <select className="w-full rounded-xl border border-slate-200 bg-canvas px-3 py-2 text-ink outline-none focus:border-brand">
                  <option>Sensor Hardware Fault</option>
                  <option>Gateway Connectivity / Offline</option>
                  <option>SCADA Integration Anomaly</option>
                  <option>Data Sync / Reporting Discrepancy</option>
                  <option>Access & User Provisioning</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Affected Plant Location</label>
                <input
                  type="text"
                  placeholder="e.g. STP Delhi 01 (Okhla Phase-III)"
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3 py-2 text-ink outline-none focus:border-brand placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1">Description & Observed Behavior</label>
                <textarea
                  rows={4}
                  placeholder="Describe the issue, error codes, and troubleshooting steps taken so far..."
                  className="w-full rounded-xl border border-slate-200 bg-canvas px-3 py-2 text-ink outline-none focus:border-brand placeholder:text-slate-400 resize-none"
                />
              </div>

              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 font-medium text-white transition hover:bg-brand-dark"
              >
                <Send size={13} /> Submit Ticket
              </button>
            </form>
          </Card>
        </div>
      </main>
    </>
  );
}
