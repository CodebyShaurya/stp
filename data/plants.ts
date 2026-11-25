import type { Plant, PlantStatus } from "@/types";

const regions: [string, number][] = [["Delhi", 8], ["Noida", 5], ["Gurugram", 5], ["Ghaziabad", 3], ["Faridabad", 3]];
const flagged: Record<string, PlantStatus> = {
  "STP Delhi 01": "critical", "STP Delhi 03": "warning", "STP Noida 02": "warning", "STP Gurugram 04": "warning",
};

export const plants: Plant[] = regions.flatMap(([region, count]) =>
  Array.from({ length: count }, (_, i) => {
    const n = String(i + 1).padStart(2, "0");
    const name = `STP ${region} ${n}`;
    return { id: `STP-${region.slice(0, 3).toUpperCase()}-${n}`, name, status: flagged[name] ?? "healthy" };
  }),
);

export const statusCounts = plants.reduce(
  (acc, p) => ({ ...acc, [p.status]: acc[p.status] + 1 }),
  { healthy: 0, warning: 0, critical: 0 } as Record<PlantStatus, number>,
);

export const recentPlants = [plants[0], plants[2], plants[9]];
