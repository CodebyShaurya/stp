"use client";

import { Activity, Gauge, MapPin, TriangleAlert, Router, FileSpreadsheet, Cpu, Radio } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { STPOverviewCard } from "@/components/dashboard/STPOverviewCard";
import { PlantHealthCard } from "@/components/dashboard/PlantHealthCard";
import { AlertList } from "@/components/dashboard/AlertList";
import { SensorReadingCard } from "@/components/dashboard/SensorReadingCard";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { AdminDataSummaryCard, AdminRecentEntriesCard } from "@/components/dashboard/AdminDataSummaryCard";
import { useSession } from "@/lib/session";

export function DashboardContent() {
  const { user, isAdmin, isEngineer } = useSession();

  return (
    <>
      <Header
        title={`Good Morning, ${user.name}`}
        subtitle={
          isAdmin
            ? "Administrator Overview • Manual Data Entry, Locations & Merged IoT Gateways"
            : "Site Telemetry Overview • Real-Time Sensor Monitoring with 15-Minute Moving Averages"
        }
      />
      <main className="space-y-4 px-3.5 pb-9 sm:px-7">
        {/* Metric Cards */}
        {isAdmin ? (
          // Admin metrics: NO SENSORS
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              title="Total STP Locations"
              value="24"
              subtitle="Registered treatment plants (Delhi NCR)"
              icon={MapPin}
              trend={{ text: "+2 this quarter", direction: "up" }}
            />
            <MetricCard
              title="Connected Gateways"
              value="33"
              suffix="/ 36"
              subtitle="Edge IoT gateways communicating"
              icon={Router}
              trend={{ text: "91.7% online", direction: "up" }}
              footer={
                <div className="h-1.5 rounded-full bg-slate-100">
                  <div className="h-1.5 w-[91.7%] rounded-full bg-brand" />
                </div>
              }
            />
            <MetricCard
              title="Active Alerts"
              value="12"
              subtitle="3 critical, 5 warning, 4 informational"
              icon={TriangleAlert}
              trend={{ text: "3 critical", direction: "up", good: false }}
              footer={
                <div className="flex h-1.5 gap-1 overflow-hidden rounded-full">
                  <span className="flex-[3] bg-red-500" />
                  <span className="flex-[5] bg-amber-400" />
                  <span className="flex-[4] bg-sky-400" />
                </div>
              }
            />
            <MetricCard
              title="Data Entries Logged"
              value="18"
              suffix="/ 24"
              subtitle="Manual daily lab records entered"
              icon={FileSpreadsheet}
              trend={{ text: "+4 pending", direction: "up" }}
            />
          </div>
        ) : (
          // Site Engineer metrics: SENSORS & 15-MIN MOVING AVG
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              title="Active Sensors"
              value="1,248"
              suffix="/ 1,280"
              subtitle="Live probes reporting telemetry"
              icon={Cpu}
              trend={{ text: "97.5% online", direction: "up" }}
              footer={
                <div className="h-1.5 rounded-full bg-slate-100">
                  <div className="h-1.5 w-[97.5%] rounded-full bg-brand" />
                </div>
              }
            />
            <MetricCard
              title="15-Min Moving Avg"
              value="98.4%"
              subtitle="Smoothed parameter nominal rate"
              icon={Radio}
              trend={{ text: "15m interval", direction: "up" }}
              footer={
                <div className="h-1.5 rounded-full bg-slate-100">
                  <div className="h-1.5 w-[98.4%] rounded-full bg-indigo-500" />
                </div>
              }
            />
            <MetricCard
              title="Active Alerts"
              value="12"
              subtitle="3 critical, 5 warning, 4 informational"
              icon={TriangleAlert}
              trend={{ text: "3 critical", direction: "up", good: false }}
              footer={
                <div className="flex h-1.5 gap-1 overflow-hidden rounded-full">
                  <span className="flex-[3] bg-red-500" />
                  <span className="flex-[5] bg-amber-400" />
                  <span className="flex-[4] bg-sky-400" />
                </div>
              }
            />
            <MetricCard
              title="Equipment Health"
              value="96.5%"
              subtitle="Operational blower & pump status"
              icon={Gauge}
              trend={{ text: "+0.8 pts", direction: "up" }}
            />
          </div>
        )}

        {/* Middle Section */}
        {isAdmin ? (
          // Admin: STP Overview + Admin Data Entry Summary (NO Plant Health!)
          <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
            <STPOverviewCard />
            <AdminDataSummaryCard />
          </div>
        ) : (
          // Engineer: STP Overview + Plant Health Card
          <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
            <STPOverviewCard />
            <PlantHealthCard />
          </div>
        )}

        {/* Bottom Section */}
        {isAdmin ? (
          // Admin: Alert List + Admin Recent Entries + Performance Chart (NO Sensor Reading!)
          <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
            <AlertList />
            <AdminRecentEntriesCard />
            <PerformanceChart />
          </div>
        ) : (
          // Engineer: Alert List + Sensor Reading (with 15m avg) + Performance Chart
          <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
            <AlertList />
            <SensorReadingCard />
            <PerformanceChart />
          </div>
        )}
      </main>
    </>
  );
}
