import { Award } from "lucide-react";
import { Card, IconTile } from "@/components/ui/Card";
import { topPerformingPlants } from "@/data/analytics";

export function TopPlantsTable() {
  return (
    <Card className="flex flex-col">
      <div className="flex items-center gap-2.5">
        <IconTile icon={Award} />
        <div>
          <h3 className="text-lg font-medium text-ink">Top Performing Plants</h3>
          <p className="text-xs text-slate-500">Ranked by treatment efficiency and regulatory compliance score</p>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-medium uppercase tracking-wider text-slate-400">
              <th className="pb-3 pr-4 font-medium">Rank</th>
              <th className="pb-3 pr-4 font-medium">Plant Name</th>
              <th className="pb-3 pr-4 font-medium">Region</th>
              <th className="pb-3 pr-4 font-medium text-right">Efficiency (%)</th>
              <th className="pb-3 font-medium text-right">Compliance Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {topPerformingPlants.map((plant) => (
              <tr key={plant.rank} className="group hover:bg-canvas/60 transition-colors">
                <td className="py-3 pr-4">
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${
                      plant.rank === 1
                        ? "bg-amber-100 text-amber-800"
                        : plant.rank === 2
                        ? "bg-slate-200 text-slate-700"
                        : plant.rank === 3
                        ? "bg-amber-50 text-amber-900 border border-amber-200"
                        : "text-slate-500"
                    }`}
                  >
                    {plant.rank}
                  </span>
                </td>
                <td className="py-3 pr-4 font-medium text-ink">{plant.name}</td>
                <td className="py-3 pr-4 text-slate-600">{plant.region}</td>
                <td className="py-3 pr-4 text-right font-medium text-ink tabular-nums">{plant.efficiency}%</td>
                <td className="py-3 text-right tabular-nums">
                  <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                    {plant.complianceScore} / 100
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
