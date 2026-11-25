import Link from "next/link";
import { ArrowRight, Router } from "lucide-react";
import { plants, recentPlants, statusCounts } from "@/data/plants";
import { plantStatusStyles } from "@/lib/theme";

const nodes = plants.slice(0, 14).map((p, i) => {
  const outer = i < 9;
  const angle = (i * 2 * Math.PI) / (outer ? 9 : 5) + (outer ? 0.3 : 0.9);
  const r = outer ? 1 : 0.5;
  return { id: p.id, status: p.status, x: Math.round((210 + 165 * r * Math.cos(angle)) * 10) / 10, y: Math.round((120 + 92 * r * Math.sin(angle)) * 10) / 10 };
});

export function STPOverviewCard() {
  const attention = statusCounts.warning + statusCounts.critical;
  const stats: [string, number][] = [
    ["Total plants", plants.length], ["Operational", statusCounts.healthy + statusCounts.warning], ["Need attention", attention],
  ];
  return (
    <section className="relative overflow-hidden rounded-hero bg-brand p-6 text-white sm:p-8">
      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col justify-between gap-7">
          <div>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Your STP Network</h2>
            <p className="mt-2.5 max-w-xs text-sm text-white/80">Monitor all your treatment plants from one place.</p>
          </div>
          <dl className="flex gap-7">
            {stats.map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-sm text-white/75">{label}</dt>
                <dd className="text-2xl font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <svg viewBox="0 0 420 240" className="h-auto w-full" role="img" aria-label="Network of connected treatment plants around a central gateway">
          <circle cx="210" cy="120" r="60" className="fill-none stroke-white/20" />
          <circle cx="210" cy="120" r="115" className="fill-none stroke-white/15" />
          {nodes.map((n) => <line key={`l-${n.id}`} x1="210" y1="120" x2={n.x} y2={n.y} className="stroke-white/30" strokeWidth="1.5" />)}
          {nodes.map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r="11" className="fill-white" />
              <circle cx={n.x} cy={n.y} r="6" className={plantStatusStyles[n.status].fill} />
            </g>
          ))}
          <circle cx="210" cy="120" r="20" className="fill-brand-deep" />
          <circle cx="210" cy="120" r="9" className="fill-white" />
        </svg>
      </div>
      <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center">
        <Link href="/locations" className="inline-flex items-center justify-between gap-6 self-start rounded-full bg-ink py-2 pl-7 pr-2 text-base font-medium text-white transition hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
          View All Locations
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink"><ArrowRight size={18} aria-hidden="true" /></span>
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 flex items-center gap-1.5 text-sm text-white/80"><Router size={16} aria-hidden="true" />Recently opened</span>
          {recentPlants.map((p) => (
            <Link key={p.id} href={`/locations?q=${encodeURIComponent(p.id)}`} className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-sm hover:bg-white/25">
              <span className={`h-2 w-2 rounded-full ${plantStatusStyles[p.status].dot}`} />
              {p.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
