import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const description =
  "Monitor multiple sewage treatment plants through real-time sensor data, operational analytics, intelligent alerts and predictive maintenance.";

export const metadata: Metadata = {
  title: { default: "STP Monitor | Smart Plant Monitoring Platform", template: "%s | STP Monitor" },
  description,
  applicationName: "STP Monitor",
  keywords: ["STP Monitoring", "Sewage Treatment Plant", "Remote Plant Monitoring", "IoT Monitoring", "Sensor Analytics", "Predictive Maintenance", "Water Treatment Analytics"],
  openGraph: { title: "STP Monitor | Smart Plant Monitoring Platform", description, siteName: "STP Monitor", type: "website" },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#F1F6FC" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} bg-canvas font-sans text-ink antialiased`}>{children}</body>
    </html>
  );
}
