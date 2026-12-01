import type { Role } from "@/types";

export interface AppUser {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: Role;
  roleLabel: string;
  password?: string;
  description: string;
}

export const APP_USERS: Record<"admin" | "engineer", AppUser> = {
  admin: {
    id: "usr-admin",
    name: "Aarav Sharma",
    email: "admin@stpmonitor.in",
    initials: "AS",
    role: "admin",
    roleLabel: "System Administrator",
    password: "admin123",
    description: "Full management, data entry, merged locations & gateways. No sensors.",
  },
  engineer: {
    id: "usr-engineer",
    name: "Vikram Singh",
    email: "engineer@stpmonitor.in",
    initials: "VS",
    role: "engineer",
    roleLabel: "Site Engineer",
    password: "engineer123",
    description: "Sensor telemetry focus with 15-min rolling averages. No reports.",
  },
};

export const COOKIE_KEYS = {
  ROLE: "stp_user_role",
  EMAIL: "stp_user_email",
  NAME: "stp_user_name",
  LOGGED_IN: "stp_logged_in",
} as const;
