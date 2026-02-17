"use client";

import { useMemo } from "react";
import { useTodayEntries } from "@/hooks/useTodayEntries";
import { TimeEntryRow } from "./TimeEntryRow";
import { formatMinutesToHHMM } from "@/lib/utils/time";
import { Loader2 } from "lucide-react";

interface ProjectGroup {
  projectId: string | null;
  projectName: string;
  projectColor: string;
  totalMinutes: number;
}

export function TimeEntryList() {
  const { data: entries = [], isLoading, error } = useTodayEntries();

  const projectSummary = useMemo(() => {
    const map = new Map<string, ProjectGroup>();
    for (const entry of entries) {
      if (!entry.endTime && entry.startTime) continue;
      const key = entry.projectId ?? "__none__";
      const existing = map.get(key);
      if (existing) { existing.totalMinutes += entry.durationMinutes; }
      else {
        map.set(key, {
          projectId: entry.projectId,
          projectName: entry.project?.name ?? "No Project",
          projectColor: entry.project?.color ?? "#94a3b8",
          totalMinutes: entry.durationMinutes,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => b.totalMinutes - a.totalMinutes);
  }, [entries]);

  const totalMinutesToday = useMemo(
    () => projectSummary.reduce((sum, g) => sum + g.totalMinutes, 0), [projectSummary]
  );

  if (isLoading) return <div className="flex items-center justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-gray-400" /></div>;
  if (error) return <p className="py-8 text-center text-sm text-red-500">Failed to load entries. Please try again.</p>;

  return (
    <div className="space-y-6">
      {projectSummary.length > 0 && (
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-700">Today&apos;s Summary</h3>
            <span className="font-mono text-sm font-bold text-gray-900">{formatMinutesToHHMM(totalMinutesToday)}</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {projectSummary.map((group) => (
              <div key={group.projectId ?? "none"} className="flex items-center gap-2 rounded-full border border-gray-100 px-3 py-1">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: group.projectColor }} />
                <span className="text-xs font-medium text-gray-700">{group.projectName}</span>
                <span className="font-mono text-xs text-gray-500">{formatMinutesToHHMM(group.totalMinutes)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {entries.length === 0 ? (
        <p className="py-12 text-center text-sm text-gray-400">No entries today. Start tracking your time!</p>
      ) : (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-gray-700">Today&apos;s Entries ({entries.length})</h3>
          {entries.map((entry) => (<TimeEntryRow key={entry.id} entry={entry} />))}
        </div>
      )}
    </div>
  );
}
