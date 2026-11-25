import {
  Cpu, FolderOpen, LayoutDashboard, LineChart, MapPin, BellRing, Router, Settings, Users, Wrench, FileText,
  type LucideIcon,
} from "lucide-react";
import type { Role } from "@/types";

export interface NavItem { label: string; href: string; icon: LucideIcon; roles: Role[] }
export interface NavGroup { title: string; items: NavItem[] }

const everyone: Role[] = ["super_admin", "org_admin", "regional_manager", "plant_manager", "maintenance_engineer", "site_operator", "auditor"];
const admins: Role[] = ["super_admin", "org_admin"];

export const navGroups: NavGroup[] = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, roles: everyone },
      { label: "STP Locations", href: "/locations", icon: MapPin, roles: everyone },
      { label: "Sensors & Equipment", href: "/sensors", icon: Cpu, roles: everyone },
      { label: "Analytics", href: "/analytics", icon: LineChart, roles: everyone },
    ],
  },
  {
    title: "Operations",
    items: [
      { label: "Alerts & Notifications", href: "/alerts", icon: BellRing, roles: everyone },
      { label: "Maintenance", href: "/maintenance", icon: Wrench, roles: [...admins, "regional_manager", "plant_manager", "maintenance_engineer"] },
      { label: "Reports", href: "/reports", icon: FileText, roles: [...admins, "regional_manager", "plant_manager", "auditor"] },
    ],
  },
  {
    title: "Management",
    items: [
      { label: "Users & Roles", href: "/users", icon: Users, roles: admins },
      { label: "Gateway Management", href: "/gateways", icon: Router, roles: [...admins, "regional_manager", "maintenance_engineer"] },
      { label: "Documents & Lab Reports", href: "/documents", icon: FolderOpen, roles: [...admins, "regional_manager", "plant_manager", "auditor"] },
      { label: "Settings", href: "/settings", icon: Settings, roles: [...admins, "plant_manager"] },
    ],
  },
];
