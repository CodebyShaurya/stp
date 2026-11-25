import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { Card, IconTile } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

interface Props {
  title: string; value: string; suffix?: string; subtitle: string; icon: LucideIcon;
  trend?: { text: string; direction: "up" | "down"; good?: boolean };
  footer?: ReactNode;
}

export function MetricCard({ title, value, suffix, subtitle, icon, trend, footer }: Props) {
  const TrendIcon = trend?.direction === "down" ? TrendingDown : TrendingUp;
  const good = trend?.good ?? trend?.direction === "up";
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <IconTile icon={icon} />
          <h3 className="text-sm font-medium text-ink">{title}</h3>
        </div>
        {trend && (
          <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium", good ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600")}>
            <TrendIcon size={13} aria-hidden="true" />
            {trend.text}
          </span>
        )}
      </div>
      <div>
        <p className="text-4xl font-semibold tracking-tight text-ink">
          {value}
          {suffix && <span className="ml-1 text-lg font-normal text-slate-400">{suffix}</span>}
        </p>
        <p className="mt-1.5 text-xs text-slate-500">{subtitle}</p>
      </div>
      {footer}
    </Card>
  );
}
