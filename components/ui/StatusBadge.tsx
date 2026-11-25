import type { Severity } from "@/types";
import { severityStyles } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function StatusBadge({ severity, label, className }: { severity: Severity; label?: string; className?: string }) {
  const s = severityStyles[severity];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", s.badge, className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} />
      {label ?? s.label}
    </span>
  );
}
