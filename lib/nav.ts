import {
  Cpu,
  FolderOpen,
  LayoutDashboard,
  LineChart,
  MapPin,
  BellRing,
  Router,
  Settings,
  Users,
  Wrench,
  FileText,
  FileSpreadsheet,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "@/types";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  roles: Role[];
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

const allRoles: Role[] = [
  "admin",
  "engineer",
  "super_admin",
  "org_admin",
  "regional_manager",
  "plant_manager",
  "maintenance_engineer",
  "site_operator",
  "auditor",
];

const adminRoles: Role[] = ["admin", "super_admin", "org_admin"];

// Sensors: NOT for admin ("admin - no sensor")
const sensorRoles: Role[] = [
  "engineer",
  "super_admin",
  "org_admin",
  "regional_manager",
  "plant_manager",
  "maintenance_engineer",
  "site_operator",
  "auditor",
];

// Reports: NOT for site engineer ("engineer - no report")
const reportRoles: Role[] = [
  "admin",
  "super_admin",
  "org_admin",
  "regional_manager",
  "plant_manager",
  "auditor",
];

export const navGroups: NavGroup[] = [
  {
    title: "Overview",
    items: [
      // { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, roles: allRoles },
      { label: "Locations & Gateways", href: "/locations", icon: MapPin, roles: allRoles },
      // Sensors: hidden for Admin
      { label: "Sensors (15m Avg)", href: "/sensors", icon: Cpu, roles: sensorRoles },
      // Data Entry: Admin only
      { label: "Data Entry", href: "/data-entry", icon: FileSpreadsheet, roles: adminRoles },
      { label: "Analytics", href: "/analytics", icon: LineChart, roles: allRoles },
    ],
  },
  {
    title: "Operations",
    items: [
      { label: "Alerts & Notifications", href: "/alerts", icon: BellRing, roles: allRoles },
      { label: "Maintenance", href: "/maintenance", icon: Wrench, roles: allRoles },
      // Reports: hidden for Engineer
      { label: "Reports", href: "/reports", icon: FileText, roles: reportRoles },
    ],
  },
  {
    title: "Management",
    items: [
      { label: "Users & Roles", href: "/users", icon: Users, roles: adminRoles },
      // Gateways link for engineers / ops; for admin, it's merged in Locations & Gateways
      { label: "Gateway Management", href: "/gateways", icon: Router, roles: ["engineer", "super_admin", "regional_manager", "maintenance_engineer"] },
      { label: "Documents & Lab Reports", href: "/documents", icon: FolderOpen, roles: allRoles },
      { label: "Settings", href: "/settings", icon: Settings, roles: adminRoles },
    ],
  },
];
