export type DocCategory = "Lab Report" | "Compliance" | "SOP" | "Permit" | "Audit";

export interface Document {
  id: string;
  title: string;
  category: DocCategory;
  plant: string;
  uploadedBy: string;
  date: string;
  size: string;
}

export const documents: Document[] = [
  { id: "DOC-001", title: "Water Quality Analysis - November 2026", category: "Lab Report", plant: "Delhi - Okhla Phase III", uploadedBy: "Dr. Priya Sharma", date: "22/11/2026", size: "2.4 MB" },
  { id: "DOC-002", title: "CPCB Compliance Certificate Q3 2026", category: "Compliance", plant: "All Plants", uploadedBy: "Rajesh Verma", date: "18/11/2026", size: "1.1 MB" },
  { id: "DOC-003", title: "Aeration System SOP v2.1", category: "SOP", plant: "Noida - Sector 50", uploadedBy: "Amit Patel", date: "15/11/2026", size: "845 KB" },
  { id: "DOC-004", title: "DPCC Consent to Operate - Renewal", category: "Permit", plant: "Delhi - Rohini Sector 22", uploadedBy: "Sunita Mehra", date: "12/11/2026", size: "3.2 MB" },
  { id: "DOC-005", title: "Annual Environmental Audit Report 2026", category: "Audit", plant: "Gurugram - Sector 62", uploadedBy: "EcoAudit Services", date: "08/11/2026", size: "5.7 MB" },
  { id: "DOC-006", title: "Effluent Discharge Analysis - October 2026", category: "Lab Report", plant: "Ghaziabad - Indirapuram", uploadedBy: "Dr. Priya Sharma", date: "02/11/2026", size: "1.8 MB" },
  { id: "DOC-007", title: "Chemical Dosing SOP - Alum & PAC", category: "SOP", plant: "All Plants", uploadedBy: "Deepak Joshi", date: "28/10/2026", size: "620 KB" },
  { id: "DOC-008", title: "HSPCB Compliance Report - Faridabad", category: "Compliance", plant: "Faridabad - Sector 21", uploadedBy: "Rajesh Verma", date: "25/10/2026", size: "1.4 MB" },
  { id: "DOC-009", title: "Sludge Management & Disposal SOP", category: "SOP", plant: "Delhi - Vasant Kunj", uploadedBy: "Amit Patel", date: "20/10/2026", size: "710 KB" },
  { id: "DOC-010", title: "BOD & COD Lab Test Report - Q3", category: "Lab Report", plant: "Noida - Sector 137", uploadedBy: "Dr. Meena Gupta", date: "15/10/2026", size: "2.1 MB" },
  { id: "DOC-011", title: "Internal Compliance Audit - Delhi Plants", category: "Audit", plant: "Delhi - All", uploadedBy: "Vikram Sethi", date: "10/10/2026", size: "4.3 MB" },
  { id: "DOC-012", title: "Groundwater Abstraction Permit 2026-27", category: "Permit", plant: "Gurugram - Sector 48", uploadedBy: "Sunita Mehra", date: "05/10/2026", size: "980 KB" },
  { id: "DOC-013", title: "Microbiology Lab Report - September 2026", category: "Lab Report", plant: "Delhi - Okhla Phase III", uploadedBy: "Dr. Priya Sharma", date: "30/09/2026", size: "1.6 MB" },
  { id: "DOC-014", title: "Emergency Response SOP v3.0", category: "SOP", plant: "All Plants", uploadedBy: "Deepak Joshi", date: "25/09/2026", size: "1.2 MB" },
];

export const docCategories = ["All", "Lab Reports", "Compliance", "SOPs", "Permits", "Audits"] as const;
export type DocCategoryFilter = (typeof docCategories)[number];

export const categoryFilterMap: Record<DocCategoryFilter, DocCategory | null> = {
  All: null,
  "Lab Reports": "Lab Report",
  Compliance: "Compliance",
  SOPs: "SOP",
  Permits: "Permit",
  Audits: "Audit",
};
