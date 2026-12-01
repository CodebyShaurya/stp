"use client";

import { useState } from "react";
import type { Role } from "@/types";
import type { User } from "@/data/users";
import { roleLabels } from "@/data/users";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const filterOptions: { label: string; value: Role | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Administrator", value: "admin" },
  { label: "Site Engineer", value: "engineer" },
  { label: "Organization Admin", value: "org_admin" },
  { label: "Regional Manager", value: "regional_manager" },
  { label: "Plant Manager", value: "plant_manager" },
  { label: "Maintenance Engineer", value: "maintenance_engineer" },
  { label: "Site Operator", value: "site_operator" },
  { label: "Auditor", value: "auditor" },
];

export function UsersTable({ users }: { users: User[] }) {
  const [activeFilter, setActiveFilter] = useState<Role | "all">("all");

  const filtered = activeFilter === "all"
    ? users
    : users.filter((u) => u.role === activeFilter);

  return (
    <Card>
      {/* Filter bar */}
      <div className="flex flex-wrap items-center gap-2">
        {filterOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setActiveFilter(opt.value)}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-sm font-medium transition",
              activeFilter === opt.value
                ? "bg-brand text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-medium uppercase tracking-wider text-slate-400">
              <th className="pb-3 pr-4 font-medium">Name</th>
              <th className="pb-3 pr-4 font-medium">Email</th>
              <th className="pb-3 pr-4 font-medium">Role</th>
              <th className="pb-3 pr-4 font-medium">Assigned Plants</th>
              <th className="pb-3 pr-4 font-medium">Status</th>
              <th className="pb-3 font-medium">Last Login</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((user) => (
              <tr key={user.id} className="group">
                <td className="py-3.5 pr-4 font-medium text-ink">{user.name}</td>
                <td className="py-3.5 pr-4 text-slate-500">{user.email}</td>
                <td className="py-3.5 pr-4">
                  <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                    {roleLabels[user.role]}
                  </span>
                </td>
                <td className="py-3.5 pr-4 text-slate-500">
                  {user.assignedPlants.join(", ")}
                </td>
                <td className="py-3.5 pr-4">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
                      user.status === "Active"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        user.status === "Active" ? "bg-emerald-500" : "bg-slate-400"
                      )}
                    />
                    {user.status}
                  </span>
                </td>
                <td className="py-3.5 text-slate-500">{user.lastLogin}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Count footer */}
      <p className="mt-4 text-sm text-slate-400">
        Showing {filtered.length} of {users.length} users
      </p>
    </Card>
  );
}
