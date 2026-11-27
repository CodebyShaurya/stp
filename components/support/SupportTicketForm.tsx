"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export function SupportTicketForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={24} />
        </div>
        <h4 className="mt-3 text-sm font-semibold text-ink">Ticket #STP-8419 Submitted</h4>
        <p className="mt-1 text-xs text-slate-500 max-w-xs">
          Our engineering support team has been notified. A technical response will be sent within 2 hours.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-4 text-xs font-medium text-brand hover:underline"
        >
          Submit another ticket
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-3 text-xs" onSubmit={handleSubmit}>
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
        type="submit"
        className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 font-medium text-white transition hover:bg-brand-dark"
      >
        <Send size={13} /> Submit Ticket
      </button>
    </form>
  );
}
