"use client";

import { formatMinutesToHHMM } from "@/lib/utils/time";
import type { ReportEntry } from "@/lib/types";

interface ReportTableProps { entries: ReportEntry[]; }

export function ReportTable({ entries }: ReportTableProps) {
  if (entries.length === 0) return <p className="py-8 text-center text-sm text-gray-400">No entries for this period.</p>;

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Date</th>
            <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Task</th>
            <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Project</th>
            <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Duration</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {entries.map((entry) => (
            <tr key={entry.id} className="hover:bg-gray-50">
              <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-600">{entry.entryDate}</td>
              <td className="px-4 py-3 text-sm font-medium text-gray-900">{entry.taskName}</td>
              <td className="px-4 py-3 text-sm">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: entry.projectColor }} />
                  <span className="text-gray-700">{entry.projectName}</span>
                </span>
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right font-mono text-sm text-gray-700">{formatMinutesToHHMM(entry.durationMinutes)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
