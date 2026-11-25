import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("rounded-card border border-slate-200/60 bg-white p-5 shadow-sm", className)}>{children}</section>;
}

export function IconTile({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-canvas text-ink", className)}>
      <Icon size={20} aria-hidden="true" />
    </span>
  );
}
