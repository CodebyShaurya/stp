import type { Metadata } from "next";
import { DashboardContent } from "@/components/dashboard/DashboardContent";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Plant network status, telemetry readings, active alerts and performance trends across all your sewage treatment plants.",
};

export default function DashboardPage() {
  return <DashboardContent />;
}
