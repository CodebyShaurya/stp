import type { PlantStatus, Severity } from "@/types";

export const chartColors = { line: "#3B8FE0", grid: "#E6EDF6", axis: "#8A97A8" };

export const severityStyles: Record<Severity, { label: string; badge: string; dot: string }> = {
  critical: { label: "Critical", badge: "bg-red-50 text-red-600", dot: "bg-red-500" },
  warning: { label: "Warning", badge: "bg-amber-50 text-amber-700", dot: "bg-amber-400" },
  info: { label: "Info", badge: "bg-sky-50 text-sky-700", dot: "bg-sky-400" },
};

export const plantStatusStyles: Record<PlantStatus, { label: string; dot: string; fill: string }> = {
  healthy: { label: "Healthy", dot: "bg-emerald-500", fill: "fill-emerald-400" },
  warning: { label: "Warning", dot: "bg-amber-400", fill: "fill-amber-400" },
  critical: { label: "Critical", dot: "bg-red-500", fill: "fill-red-500" },
};
