import type { Role } from "@/types";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  assignedPlants: string[];
  status: "Active" | "Inactive";
  lastLogin: string;
}

export const roleLabels: Record<Role, string> = {
  super_admin: "Super Admin",
  org_admin: "Organization Admin",
  regional_manager: "Regional Manager",
  plant_manager: "Plant Manager",
  maintenance_engineer: "Maintenance Engineer",
  site_operator: "Site Operator",
  auditor: "Auditor",
};

export const users: User[] = [
  {
    id: "u-001",
    name: "Rajesh Sharma",
    email: "rajesh.sharma@stpmonitor.in",
    role: "org_admin",
    assignedPlants: ["All Plants"],
    status: "Active",
    lastLogin: "2 hours ago",
  },
  {
    id: "u-002",
    name: "Priya Nair",
    email: "priya.nair@stpmonitor.in",
    role: "regional_manager",
    assignedPlants: ["Delhi Region (8 plants)"],
    status: "Active",
    lastLogin: "30 min ago",
  },
  {
    id: "u-003",
    name: "Amit Verma",
    email: "amit.verma@stpmonitor.in",
    role: "plant_manager",
    assignedPlants: ["Okhla Phase-III", "Rithala STP"],
    status: "Active",
    lastLogin: "1 hour ago",
  },
  {
    id: "u-004",
    name: "Sunita Devi",
    email: "sunita.devi@stpmonitor.in",
    role: "maintenance_engineer",
    assignedPlants: ["Noida Sec-54", "Noida Sec-168"],
    status: "Active",
    lastLogin: "4 hours ago",
  },
  {
    id: "u-005",
    name: "Vikram Singh",
    email: "vikram.singh@stpmonitor.in",
    role: "site_operator",
    assignedPlants: ["Gurugram Sec-69"],
    status: "Active",
    lastLogin: "15 min ago",
  },
  {
    id: "u-006",
    name: "Meena Kumari",
    email: "meena.kumari@stpmonitor.in",
    role: "auditor",
    assignedPlants: ["All Plants"],
    status: "Active",
    lastLogin: "1 day ago",
  },
  {
    id: "u-007",
    name: "Arjun Patel",
    email: "arjun.patel@stpmonitor.in",
    role: "regional_manager",
    assignedPlants: ["Noida Region (6 plants)"],
    status: "Active",
    lastLogin: "3 hours ago",
  },
  {
    id: "u-008",
    name: "Deepika Reddy",
    email: "deepika.reddy@stpmonitor.in",
    role: "plant_manager",
    assignedPlants: ["Faridabad Sec-16", "Faridabad NHPC"],
    status: "Active",
    lastLogin: "5 hours ago",
  },
  {
    id: "u-009",
    name: "Ravi Tiwari",
    email: "ravi.tiwari@stpmonitor.in",
    role: "maintenance_engineer",
    assignedPlants: ["Ghaziabad Vasundhara", "Ghaziabad Indirapuram"],
    status: "Inactive",
    lastLogin: "2 weeks ago",
  },
  {
    id: "u-010",
    name: "Anjali Gupta",
    email: "anjali.gupta@stpmonitor.in",
    role: "site_operator",
    assignedPlants: ["Okhla Phase-III"],
    status: "Active",
    lastLogin: "45 min ago",
  },
  {
    id: "u-011",
    name: "Karan Malhotra",
    email: "karan.malhotra@stpmonitor.in",
    role: "plant_manager",
    assignedPlants: ["Gurugram Sec-69", "Gurugram Manesar"],
    status: "Active",
    lastLogin: "6 hours ago",
  },
  {
    id: "u-012",
    name: "Pooja Joshi",
    email: "pooja.joshi@stpmonitor.in",
    role: "site_operator",
    assignedPlants: ["Noida Sec-54"],
    status: "Inactive",
    lastLogin: "3 weeks ago",
  },
  {
    id: "u-013",
    name: "Suresh Yadav",
    email: "suresh.yadav@stpmonitor.in",
    role: "maintenance_engineer",
    assignedPlants: ["Rithala STP", "Coronation Pillar STP"],
    status: "Active",
    lastLogin: "20 min ago",
  },
  {
    id: "u-014",
    name: "Kavita Bhatt",
    email: "kavita.bhatt@stpmonitor.in",
    role: "auditor",
    assignedPlants: ["Delhi Region", "Noida Region"],
    status: "Active",
    lastLogin: "2 days ago",
  },
  {
    id: "u-015",
    name: "Mohit Saxena",
    email: "mohit.saxena@stpmonitor.in",
    role: "site_operator",
    assignedPlants: ["Ghaziabad Vasundhara"],
    status: "Inactive",
    lastLogin: "1 month ago",
  },
];
