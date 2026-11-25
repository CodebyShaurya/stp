"use client";

import { useState } from "react";
import { Eye, FileText, Search } from "lucide-react";
import { Card, IconTile } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import {
  documents,
  docCategories,
  categoryFilterMap,
  type DocCategoryFilter,
  type Document,
} from "@/data/documents";

const categoryColor: Record<string, string> = {
  "Lab Report": "bg-sky-50 text-sky-700",
  Compliance: "bg-emerald-50 text-emerald-700",
  SOP: "bg-violet-50 text-violet-700",
  Permit: "bg-amber-50 text-amber-700",
  Audit: "bg-rose-50 text-rose-700",
};

export function DocumentsTable() {
  const [active, setActive] = useState<DocCategoryFilter>("All");
  const [search, setSearch] = useState("");

  const filtered = documents.filter((d) => {
    const matchCategory = active === "All" || d.category === categoryFilterMap[active];
    const matchSearch =
      search === "" ||
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.id.toLowerCase().includes(search.toLowerCase()) ||
      d.plant.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <Card>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <IconTile icon={FileText} />
          <h3 className="text-xl font-medium text-ink">All Documents</h3>
        </div>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search documents…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-xl border border-slate-200 bg-canvas py-2 pl-9 pr-4 text-sm text-ink outline-none placeholder:text-slate-400 focus:border-brand focus:ring-1 focus:ring-brand"
          />
        </div>
      </div>

      {/* Category filter tabs */}
      <div className="mt-5 flex flex-wrap gap-2">
        {docCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              active === cat
                ? "bg-brand text-white"
                : "bg-canvas text-slate-600 hover:bg-slate-200/60"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="mt-5 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-xs font-medium uppercase tracking-wider text-slate-400">
              <th className="pb-3 pr-4">Doc ID</th>
              <th className="pb-3 pr-4">Title</th>
              <th className="pb-3 pr-4">Category</th>
              <th className="pb-3 pr-4">Plant</th>
              <th className="pb-3 pr-4">Uploaded By</th>
              <th className="pb-3 pr-4">Date</th>
              <th className="pb-3 pr-4">Size</th>
              <th className="pb-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((doc) => (
              <DocumentRow key={doc.id} doc={doc} />
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="py-10 text-center text-slate-400">
                  No documents found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-slate-400">
        Showing {filtered.length} of {documents.length} documents
      </p>
    </Card>
  );
}

function DocumentRow({ doc }: { doc: Document }) {
  return (
    <tr className="group transition-colors hover:bg-canvas/60">
      <td className="whitespace-nowrap py-3.5 pr-4 font-mono text-xs text-slate-500">{doc.id}</td>
      <td className="py-3.5 pr-4 font-medium text-ink">{doc.title}</td>
      <td className="py-3.5 pr-4">
        <span className={cn("inline-block rounded-full px-2.5 py-1 text-xs font-medium", categoryColor[doc.category])}>
          {doc.category}
        </span>
      </td>
      <td className="whitespace-nowrap py-3.5 pr-4 text-slate-600">{doc.plant}</td>
      <td className="whitespace-nowrap py-3.5 pr-4 text-slate-600">{doc.uploadedBy}</td>
      <td className="whitespace-nowrap py-3.5 pr-4 text-slate-500">{doc.date}</td>
      <td className="whitespace-nowrap py-3.5 pr-4 text-slate-500">{doc.size}</td>
      <td className="py-3.5 text-right">
        <button className="inline-flex items-center gap-1.5 rounded-lg bg-canvas px-3 py-1.5 text-xs font-medium text-brand-dark transition-colors hover:bg-brand hover:text-white">
          <Eye size={14} aria-hidden="true" />
          View
        </button>
      </td>
    </tr>
  );
}
