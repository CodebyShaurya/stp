import type { PerformancePoint } from "@/types";

// --- Efficiency Trend Data (by range) ---
export type EfficiencyRange = "7D" | "30D" | "90D";

const gen = (n: number, base: number, amp: number, label: (i: number) => string): PerformancePoint[] =>
  Array.from({ length: n }, (_, i) => ({
    label: label(i),
    value: Math.round((base + Math.sin(i / (n / 6)) * amp + Math.cos(i * 1.7) * amp * 0.3) * 10) / 10,
  }));

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const efficiencyTrend: Record<EfficiencyRange, PerformancePoint[]> = {
  "7D": gen(7, 94.8, 1.2, (i) => days[i]),
  "30D": gen(30, 94.2, 1.8, (i) => `${i + 1} Nov`),
  "90D": gen(90, 93.8, 2.4, (i) => {
    const d = new Date(2026, 8, 1);
    d.setDate(d.getDate() + i);
    return `${d.getDate()} ${["Sep", "Oct", "Nov"][d.getMonth() - 8] ?? "Nov"}`;
  }),
};

// --- Per-Parameter Sparkline Data ---
export interface ParameterTrend {
  key: string;
  label: string;
  currentValue: number;
  unit: string;
  change: number; // positive = up
  data: { label: string; value: number }[];
  color: string;
}

export const parameterTrends: ParameterTrend[] = [
  {
    key: "do",
    label: "Dissolved Oxygen",
    currentValue: 5.6,
    unit: "mg/L",
    change: 0.3,
    data: [
      { label: "Mon", value: 5.2 }, { label: "Tue", value: 5.4 }, { label: "Wed", value: 5.1 },
      { label: "Thu", value: 5.6 }, { label: "Fri", value: 5.8 }, { label: "Sat", value: 5.5 },
      { label: "Sun", value: 5.6 },
    ],
    color: "#3B8FE0",
  },
  {
    key: "ph",
    label: "pH Level",
    currentValue: 7.2,
    unit: "",
    change: -0.1,
    data: [
      { label: "Mon", value: 7.1 }, { label: "Tue", value: 7.3 }, { label: "Wed", value: 7.2 },
      { label: "Thu", value: 7.4 }, { label: "Fri", value: 7.1 }, { label: "Sat", value: 7.3 },
      { label: "Sun", value: 7.2 },
    ],
    color: "#10B981",
  },
  {
    key: "turbidity",
    label: "Turbidity",
    currentValue: 11.4,
    unit: "NTU",
    change: -1.2,
    data: [
      { label: "Mon", value: 14.0 }, { label: "Tue", value: 13.2 }, { label: "Wed", value: 12.5 },
      { label: "Thu", value: 12.8 }, { label: "Fri", value: 11.9 }, { label: "Sat", value: 11.6 },
      { label: "Sun", value: 11.4 },
    ],
    color: "#F59E0B",
  },
  {
    key: "tss",
    label: "Total Suspended Solids",
    currentValue: 18.5,
    unit: "mg/L",
    change: -2.3,
    data: [
      { label: "Mon", value: 22.0 }, { label: "Tue", value: 21.1 }, { label: "Wed", value: 20.4 },
      { label: "Thu", value: 19.8 }, { label: "Fri", value: 19.2 }, { label: "Sat", value: 18.9 },
      { label: "Sun", value: 18.5 },
    ],
    color: "#8B5CF6",
  },
];

// --- Top Performing Plants ---
export interface TopPlant {
  rank: number;
  name: string;
  region: string;
  efficiency: number;
  complianceScore: number;
}

export const topPerformingPlants: TopPlant[] = [
  { rank: 1, name: "STP Noida 03", region: "Noida", efficiency: 97.8, complianceScore: 99.5 },
  { rank: 2, name: "STP Delhi 05", region: "Delhi", efficiency: 97.2, complianceScore: 99.1 },
  { rank: 3, name: "STP Gurugram 02", region: "Gurugram", efficiency: 96.9, complianceScore: 98.8 },
  { rank: 4, name: "STP Delhi 07", region: "Delhi", efficiency: 96.5, complianceScore: 98.4 },
  { rank: 5, name: "STP Faridabad 01", region: "Faridabad", efficiency: 96.3, complianceScore: 98.2 },
  { rank: 6, name: "STP Noida 01", region: "Noida", efficiency: 95.8, complianceScore: 97.9 },
  { rank: 7, name: "STP Ghaziabad 02", region: "Ghaziabad", efficiency: 95.4, complianceScore: 97.5 },
  { rank: 8, name: "STP Delhi 08", region: "Delhi", efficiency: 95.1, complianceScore: 97.2 },
];
