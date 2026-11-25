import type { Role } from "@/types";

// Mock session. Replace with the real auth session once the backend is connected.
// Navigation filtering is a convenience only: every route handler and data query
// must re-check the role and assigned plants on the server.
export const currentUser = {
  name: "Shaurya",
  initials: "SH",
  role: "org_admin" as Role,
  roleLabel: "Organization Admin",
};
