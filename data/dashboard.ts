import type { Alert, Period, PerformancePoint, Range, SensorReading } from "@/types";

// Illustrative mock data. Swap these exports for API calls when the backend is ready.

export const alerts: Alert[] = [
  { id: "AL-2041", plant: "STP Delhi 01", sourceId: "SENS-007", description: "DO level below threshold", severity: "critical", time: "6 min ago", status: "Open" },
  { id: "AL-2040", plant: "STP Delhi 03", sourceId: "PMP-012", description: "Pump vibration above normal", severity: "warning", time: "34 min ago", status: "Acknowledged" },
  { id: "AL-2038", plant: "STP Noida 02", sourceId: "SENS-024", description: "Sensor offline", severity: "warning", time: "1 hr ago", status: "In progress" },
  { id: "AL-2035", plant: "STP Gurugram 04", sourceId: "GW-009", description: "Gateway sync delayed", severity: "info", time: "3 hr ago", status: "Open" },
];

export const sensorReadings: SensorReading[] = [
  { key: "do", label: "Dissolved Oxygen", value: 5.8, unit: "mg/L", min: 4, max: 8, scaleMax: 10, decimals: 1 },
  { key: "ph", label: "pH", value: 7.2, unit: "", min: 6.5, max: 8.5, scaleMax: 14, decimals: 1 },
  { key: "turbidity", label: "Turbidity", value: 12, unit: "NTU", min: 0, max: 20, scaleMax: 50, decimals: 0 },
  { key: "flow", label: "Flow", value: 450, unit: "m³/day", min: 300, max: 700, scaleMax: 800, decimals: 0 },
];

export const healthByPeriod: Record<Period, { score: number; caption: string; trend: number[] }> = {
  D: { score: 92, caption: "Today", trend: [90, 91, 90, 92, 91, 93, 92] },
  W: { score: 91, caption: "Last 7 days", trend: [88, 90, 89, 91, 92, 90, 91] },
  M: { score: 89, caption: "Last 30 days", trend: [85, 87, 86, 88, 90, 89, 89] },
};

const gen = (n: number, base: number, amp: number, label: (i: number) => string): PerformancePoint[] =>
  Array.from({ length: n }, (_, i) => ({
    label: label(i),
    value: Math.round((base + Math.sin(i / (n / 6)) * amp + Math.cos(i * 1.7) * amp * 0.3) * 10) / 10,
  }));

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const performanceData: Record<Range, PerformancePoint[]> = {
  "24H": gen(24, 94.5, 1.6, (i) => `${String(i).padStart(2, "0")}:00`),
  "7D": gen(7, 94.8, 1.2, (i) => days[i]),
  "30D": gen(30, 94.2, 1.8, (i) => `${i + 1} Nov`),
};
