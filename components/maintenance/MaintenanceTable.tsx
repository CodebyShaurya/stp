"use client";

import { useState } from "react";
import { Card, IconTile } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { Wrench } from "lucide-react";
import { maintenanceTasks, maintenanceStatuses } from "@/data/maintenance";
import type { MaintenanceStatus, MaintenancePriority } from "@/data/maintenance";

const priorityStyles: Record<MaintenancePriority, string> = {
  High: "bg-red-50 text-red-600",
  Medium: "bg-amber-50 text-amber-700",
  Low: "bg-sky-50 text-sky-700",
};

const statusStyles: Record<MaintenanceStatus, string> = {
  Scheduled: "bg-slate-100 text-slate-700",
  "In Progress": "bg-blue-50 text-blue-700",
  Completed: "bg-emerald-50 text-emerald-700",
  Overdue: "bg-red-50 text-red-600",
};

export function MaintenanceTable() {
  const [activeTab, setActiveTab] = useState<(typeof maintenanceStatuses)[number]>("All");

  const filtered = activeTab === "All"
    ? maintenanceTasks
    : maintenanceTasks.filter((t) => t.status === activeTab);

  return (
    <Card className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <IconTile icon={Wrench} />
          <h3 className="text-xl font-medium text-ink">Maintenance Tasks</h3>
        </div>
        <p className="text-sm text-slate-500">
          <span className="text-lg font-semibold text-ink">{filtered.length}</span>{" "}
          {activeTab === "All" ? "total" : activeTab.toLowerCase()}
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-1.5 rounded-2xl bg-canvas p-1.5">
        {maintenanceStatuses.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "rounded-xl px-4 py-2 text-sm font-medium transition-colors",
              activeTab === tab
                ? "bg-white text-ink shadow-sm"
                : "text-slate-500 hover:text-ink"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto -mx-6 px-6">
        <table className="w-full min-w-[900px] text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-xs font-medium uppercase tracking-wider text-slate-400">
              <th className="pb-3 pr-4">Task ID</th>
              <th className="pb-3 pr-4">Plant</th>
              <th className="pb-3 pr-4">Equipment</th>
              <th className="pb-3 pr-4">Description</th>
              <th className="pb-3 pr-4">Priority</th>
              <th className="pb-3 pr-4">Assigned To</th>
              <th className="pb-3 pr-4">Due Date</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((task) => (
              <tr key={task.id} className="group hover:bg-canvas/60 transition-colors">
                <td className="py-3.5 pr-4 font-medium text-ink">{task.id}</td>
                <td className="py-3.5 pr-4 text-slate-600">{task.plant}</td>
                <td className="py-3.5 pr-4 text-slate-600">{task.equipment}</td>
                <td className="py-3.5 pr-4 text-slate-500 max-w-[260px] truncate">{task.description}</td>
                <td className="py-3.5 pr-4">
                  <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium", priorityStyles[task.priority])}>
                    {task.priority}
                  </span>
                </td>
                <td className="py-3.5 pr-4 text-slate-600">{task.assignedTo}</td>
                <td className="py-3.5 pr-4 text-slate-500 whitespace-nowrap">{task.dueDate}</td>
                <td className="py-3.5">
                  <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium", statusStyles[task.status])}>
                    {task.status}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="py-12 text-center text-slate-400">
                  No maintenance tasks found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
