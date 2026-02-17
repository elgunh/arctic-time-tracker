"use client";

import { formatMinutesToHHMM } from "@/lib/utils/time";
import type { ProjectSummary } from "@/lib/types";

interface ReportSummaryProps {
  totalMinutes: number;
  byProject: ProjectSummary[];
  rangeStart: string;
  rangeEnd: string;
}

export function ReportSummary({ totalMinutes, byProject, rangeStart, rangeEnd }: ReportSummaryProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <div className="mb-1 text-xs text-gray-500">
        {rangeStart === rangeEnd ? rangeStart : `${rangeStart} – ${rangeEnd}`}
      </div>
      <div className="mb-4 flex items-baseline gap-2">
        <span className="text-3xl font-bold text-gray-900">{formatMinutesToHHMM(totalMinutes)}</span>
        <span className="text-sm text-gray-500">total</span>
      </div>
      {byProject.length === 0 ? (
        <p className="text-sm text-gray-400">No data for this period.</p>
      ) : (
        <div className="space-y-2">
          {byProject.map((item) => {
            const percentage = totalMinutes > 0 ? Math.round((item.totalMinutes / totalMinutes) * 100) : 0;
            return (
              <div key={item.projectId ?? "none"}>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.projectColor }} />
                    <span className="font-medium text-gray-700">{item.projectName}</span>
                  </div>
                  <span className="font-mono text-gray-600">{formatMinutesToHHMM(item.totalMinutes)}</span>
                </div>
                <div className="mt-1 h-1.5 w-full rounded-full bg-gray-100">
                  <div className="h-1.5 rounded-full transition-all" style={{ width: `${percentage}%`, backgroundColor: item.projectColor }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
