import type { Metadata } from "next";
import { FileText, FlaskConical, ShieldCheck, BookOpen } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Card, IconTile } from "@/components/ui/Card";
import { DocumentsTable } from "@/components/documents/DocumentsTable";

export const metadata: Metadata = {
  title: "Documents & Lab Reports",
  description:
    "Access compliance documents, lab analysis reports, and regulatory filings for all STP plants.",
};

const summaryCards = [
  { title: "Total Documents", value: "234 ", icon: FileText, color: "bg-sky-50 text-sky-600" },
  { title: "Lab Reports", value: "89", icon: FlaskConical, color: "bg-emerald-50 text-emerald-600" },
  { title: "Compliance Certificates", value: "67", icon: ShieldCheck, color: "bg-violet-50 text-violet-600" },
  { title: "SOPs", value: "78", icon: BookOpen, color: "bg-amber-50 text-amber-700" },
];

export default function DocumentsPage() {
  return (
    <>
      <Header
        title="Documents & Lab Reports"
        subtitle="Access compliance documents, lab analysis reports, and regulatory filings."
      />
      <main className="space-y-4 px-3.5 pb-9 sm:px-7">
        {/* Summary cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((c) => (
            <Card key={c.title} className="flex items-center gap-3.5">
              <IconTile icon={c.icon} className={c.color} />
              <div>
                <p className="text-xs text-slate-500">{c.title}</p>
                <p className="text-2xl font-semibold tracking-tight text-ink">{c.value}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Documents table with interactive filters */}
        <DocumentsTable />
      </main>
    </>
  );
}
