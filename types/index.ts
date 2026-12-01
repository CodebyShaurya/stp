export type Severity = "critical" | "warning" | "info";
export type PlantStatus = "healthy" | "warning" | "critical";
export type Period = "D" | "W" | "M";
export type Range = "24H" | "7D" | "30D";
export type Role =
  | "admin" | "engineer"
  | "super_admin" | "org_admin" | "regional_manager" | "plant_manager"
  | "maintenance_engineer" | "site_operator" | "auditor";

export interface Plant { id: string; name: string; status: PlantStatus }

export interface Alert {
  id: string; plant: string; sourceId: string; description: string;
  severity: Severity; time: string; status: "Open" | "Acknowledged" | "In progress" | "Resolved";
}

export interface SensorReading {
  key: string; label: string; value: number; unit: string;
  min: number; max: number; scaleMax: number; decimals: number;
}

export interface PerformancePoint { label: string; value: number }
