import Link from "next/link";
import { ArrowRight, BellRing } from "lucide-react";
import { Card, IconTile } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { alerts } from "@/data/dashboard";

export function AlertList() {
  return (
    <Card className="flex flex-col">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <IconTile icon={BellRing} />
          <h3 className="text-xl font-medium text-ink">Recent Alerts</h3>
        </div>
        <p className="text-sm text-slate-500"><span className="text-lg font-semibold text-ink">12</span> active</p>
      </div>
      <ul className="mt-5 flex-1 divide-y divide-slate-100">
        {alerts.map((a) => (
          <li key={a.id} className="py-3.5 first:pt-0">
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-medium text-ink">{a.description}</p>
              <StatusBadge severity={a.severity} />
            </div>
            <p className="mt-1 text-sm text-slate-500">{a.plant} / {a.sourceId}</p>
            <p className="mt-1 text-xs text-slate-400">{a.time} - {a.status}</p>
          </li>
        ))}
      </ul>
      <Link href="/alerts" className="mt-4 inline-flex items-center gap-2 self-start text-sm font-medium text-brand-dark hover:underline">
        View All Alerts <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </Card>
  );
}
