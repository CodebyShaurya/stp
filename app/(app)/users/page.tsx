import type { Metadata } from "next";
import { Users, UserCheck, UserX, Shield } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, IconTile } from "@/components/ui/Card";
import { UsersTable } from "@/components/users/UsersTable";
import { users } from "@/data/users";

export const metadata: Metadata = {
  title: "Users & Roles",
  description: "Manage user accounts, roles, and access permissions across the STP monitoring platform.",
};

const activeUsers = users.filter((u) => u.status === "Active").length;
const inactiveUsers = users.filter((u) => u.status === "Inactive").length;

const summaryCards = [
  { title: "Total Users", value: String(users.length), icon: Users, color: "bg-sky-50 text-sky-600", subtitle: "Registered enterprise accounts" },
  { title: "Active Users", value: String(activeUsers), icon: UserCheck, color: "bg-emerald-50 text-emerald-600", subtitle: "Active in last 30 days" },
  { title: "Inactive Users", value: String(inactiveUsers), icon: UserX, color: "bg-slate-100 text-slate-600", subtitle: "Access suspended or idle" },
  { title: "Defined Roles", value: "7", icon: Shield, color: "bg-indigo-50 text-indigo-600", subtitle: "Granular RBAC policies" },
];

export default function UsersPage() {
  return (
    <>
      <Header
        title="Users & Access Control"
        subtitle="Manage user accounts, roles, plant assignments, and role-based permissions."
      />
      <main className="space-y-4 px-3.5 pb-9 sm:px-7">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((c) => (
            <Card key={c.title} className="flex items-center gap-3.5">
              <IconTile icon={c.icon} className={c.color} />
              <div>
                <p className="text-xs text-slate-500">{c.title}</p>
                <p className="text-2xl font-semibold tracking-tight text-ink">{c.value}</p>
                <p className="text-[11px] text-slate-400">{c.subtitle}</p>
              </div>
            </Card>
          ))}
        </div>

        <UsersTable users={users} />
      </main>
    </>
  );
}
