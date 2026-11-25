export type MaintenancePriority = "High" | "Medium" | "Low";
export type MaintenanceStatus = "Scheduled" | "In Progress" | "Completed" | "Overdue";

export interface MaintenanceTask {
  id: string;
  plant: string;
  equipment: string;
  description: string;
  priority: MaintenancePriority;
  assignedTo: string;
  dueDate: string;
  status: MaintenanceStatus;
}

export const maintenanceStatuses = ["All", "Scheduled", "In Progress", "Completed", "Overdue"] as const;

export const maintenanceTasks: MaintenanceTask[] = [
  { id: "MT-001", plant: "STP Delhi 01", equipment: "Aeration Blower #2", description: "Replace worn impeller bearings and realign motor shaft", priority: "High", assignedTo: "Rajesh Kumar", dueDate: "2026-11-27", status: "Overdue" },
  { id: "MT-002", plant: "STP Noida 02", equipment: "Clarifier Drive Unit", description: "Lubricate gear assembly and inspect torque overload sensor", priority: "Medium", assignedTo: "Amit Singh", dueDate: "2026-11-28", status: "In Progress" },
  { id: "MT-003", plant: "STP Gurugram 04", equipment: "SBR Decanter Arm", description: "Calibrate decanter level sensor and replace rubber seal", priority: "High", assignedTo: "Priya Sharma", dueDate: "2026-11-26", status: "Overdue" },
  { id: "MT-004", plant: "STP Delhi 03", equipment: "RAS Pump #1", description: "Scheduled impeller inspection and mechanical seal replacement", priority: "Medium", assignedTo: "Suresh Mehta", dueDate: "2026-12-01", status: "Scheduled" },
  { id: "MT-005", plant: "STP Faridabad 01", equipment: "UV Disinfection Module", description: "Replace UV lamp bank (8 lamps) — exceeded 9,000 hr runtime", priority: "High", assignedTo: "Deepak Verma", dueDate: "2026-11-29", status: "In Progress" },
  { id: "MT-006", plant: "STP Ghaziabad 01", equipment: "Belt Filter Press", description: "Tension belt adjustment and polymer dosing pump calibration", priority: "Low", assignedTo: "Vikram Rao", dueDate: "2026-12-05", status: "Scheduled" },
  { id: "MT-007", plant: "STP Delhi 05", equipment: "Inlet Screen Chamber", description: "Clear debris from bar screens and inspect raking mechanism", priority: "Medium", assignedTo: "Anil Gupta", dueDate: "2026-12-02", status: "Scheduled" },
  { id: "MT-008", plant: "STP Noida 04", equipment: "Chemical Dosing Pump", description: "Replace diaphragm and recalibrate PAC dosing controller", priority: "Medium", assignedTo: "Ravi Tiwari", dueDate: "2026-11-30", status: "In Progress" },
  { id: "MT-009", plant: "STP Gurugram 02", equipment: "MBBR Media Retention", description: "Inspect sieve screens for biofilm clogging and replace damaged panels", priority: "Low", assignedTo: "Manish Joshi", dueDate: "2026-12-08", status: "Scheduled" },
  { id: "MT-010", plant: "STP Delhi 02", equipment: "Blower VFD Panel", description: "Annual preventive maintenance on VFD — firmware update and thermography", priority: "Medium", assignedTo: "Rajesh Kumar", dueDate: "2026-11-20", status: "Completed" },
  { id: "MT-011", plant: "STP Faridabad 03", equipment: "Sludge Thickener", description: "Clean overflow weir and recalibrate sludge blanket level sensor", priority: "Low", assignedTo: "Amit Singh", dueDate: "2026-11-18", status: "Completed" },
  { id: "MT-012", plant: "STP Noida 01", equipment: "DO Sensor Array", description: "Replace dissolved oxygen probe membranes in all 4 aerobic zones", priority: "High", assignedTo: "Priya Sharma", dueDate: "2026-11-25", status: "Overdue" },
  { id: "MT-013", plant: "STP Delhi 08", equipment: "Effluent Transfer Pump", description: "Vibration analysis and coupling alignment — quarterly PM", priority: "Medium", assignedTo: "Suresh Mehta", dueDate: "2026-12-03", status: "Scheduled" },
  { id: "MT-014", plant: "STP Gurugram 01", equipment: "PLC Control Panel", description: "Backup PLC program, test I/O modules, and replace UPS battery", priority: "High", assignedTo: "Deepak Verma", dueDate: "2026-11-29", status: "In Progress" },
  { id: "MT-015", plant: "STP Ghaziabad 02", equipment: "Settling Tank Scraper", description: "Replace scraper blades and inspect drive chain tension", priority: "Low", assignedTo: "Vikram Rao", dueDate: "2026-12-10", status: "Scheduled" },
];

export const maintenanceSummary = {
  scheduled: 18,
  inProgress: 6,
  overdue: 3,
  completedThisMonth: 42,
};
