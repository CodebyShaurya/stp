export type ReportType = "Compliance" | "Performance" | "Maintenance" | "Lab";
export type ReportStatus = "Draft" | "Ready" | "Approved" | "Sent";

export interface Report {
  id: string;
  title: string;
  type: ReportType;
  plant: string;
  generatedDate: string;
  status: ReportStatus;
}

export const reportTypes = ["All", "Compliance", "Performance", "Maintenance", "Lab"] as const;

export const reports: Report[] = [
  { id: "RPT-001", title: "CPCB Monthly Effluent Compliance — Nov 2026", type: "Compliance", plant: "STP Delhi 01", generatedDate: "2026-11-24", status: "Approved" },
  { id: "RPT-002", title: "BOD/COD Performance Trend Analysis Q4", type: "Performance", plant: "STP Noida 02", generatedDate: "2026-11-23", status: "Ready" },
  { id: "RPT-003", title: "Preventive Maintenance Summary — Nov 2026", type: "Maintenance", plant: "STP Gurugram 04", generatedDate: "2026-11-22", status: "Draft" },
  { id: "RPT-004", title: "Treated Water Lab Test Report — Week 47", type: "Lab", plant: "STP Delhi 03", generatedDate: "2026-11-22", status: "Sent" },
  { id: "RPT-005", title: "DPCC Compliance Certificate Submission", type: "Compliance", plant: "STP Faridabad 01", generatedDate: "2026-11-21", status: "Sent" },
  { id: "RPT-006", title: "Energy Consumption & Blower Efficiency Report", type: "Performance", plant: "STP Ghaziabad 01", generatedDate: "2026-11-20", status: "Approved" },
  { id: "RPT-007", title: "Corrective Maintenance Log — Aeration System", type: "Maintenance", plant: "STP Delhi 05", generatedDate: "2026-11-19", status: "Ready" },
  { id: "RPT-008", title: "Microbiological Analysis — Fecal Coliform", type: "Lab", plant: "STP Noida 04", generatedDate: "2026-11-18", status: "Approved" },
  { id: "RPT-009", title: "CPCB Online Monitoring Data Validation", type: "Compliance", plant: "STP Gurugram 02", generatedDate: "2026-11-17", status: "Sent" },
  { id: "RPT-010", title: "SBR Cycle Optimization & TSS Reduction Report", type: "Performance", plant: "STP Delhi 02", generatedDate: "2026-11-16", status: "Draft" },
  { id: "RPT-011", title: "Quarterly Equipment Health Inspection Report", type: "Maintenance", plant: "STP Faridabad 03", generatedDate: "2026-11-15", status: "Approved" },
  { id: "RPT-012", title: "Heavy Metals & Toxicity Lab Analysis", type: "Lab", plant: "STP Noida 01", generatedDate: "2026-11-14", status: "Ready" },
  { id: "RPT-013", title: "NGT Compliance Audit Report — H2 2026", type: "Compliance", plant: "STP Delhi 08", generatedDate: "2026-11-13", status: "Draft" },
  { id: "RPT-014", title: "Sludge Dewatering & Disposal Performance", type: "Performance", plant: "STP Gurugram 01", generatedDate: "2026-11-12", status: "Sent" },
  { id: "RPT-015", title: "Chemical Dosing & Polymer Consumption Log", type: "Maintenance", plant: "STP Ghaziabad 02", generatedDate: "2026-11-11", status: "Ready" },
];

export const reportsSummary = {
  total: 156,
  thisMonth: 12,
  pendingReview: 5,
  compliance: 89,
};
