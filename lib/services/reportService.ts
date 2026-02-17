import { reportRepo } from "@/lib/repositories/reportRepo";
import { getWeekRange, getMonthRange, parseDateString } from "@/lib/utils/dates";
import { formatMinutesToHHMM } from "@/lib/utils/time";
import { generateCSVContent } from "@/lib/utils/csv";
import { format } from "date-fns";

type ReportMode = "day" | "week" | "month";

interface ProjectSummary {
  projectId: string | null;
  projectName: string;
  projectColor: string;
  totalMinutes: number;
}

interface ReportEntry {
  id: string;
  entryDate: string;
  taskName: string;
  projectName: string;
  projectColor: string;
  durationMinutes: number;
  startTime: string | null;
  endTime: string | null;
}

interface ReportResult {
  rangeStart: string;
  rangeEnd: string;
  totalMinutes: number;
  byProject: ProjectSummary[];
  entries: ReportEntry[];
}

function computeRange(mode: ReportMode, dateStr: string): { start: string; end: string } {
  const date = parseDateString(dateStr);
  switch (mode) {
    case "day": return { start: dateStr, end: dateStr };
    case "week": return getWeekRange(date);
    case "month": return getMonthRange(date);
  }
}

export const reportService = {
  async getReport(mode: ReportMode, dateStr: string): Promise<ReportResult> {
    const { start, end } = computeRange(mode, dateStr);
    const entries = await reportRepo.getEntriesInRange(start, end);
    const totalMinutes = entries.reduce((sum, e) => sum + e.durationMinutes, 0);

    const projectMap = new Map<string, ProjectSummary>();
    for (const entry of entries) {
      const key = entry.projectId ?? "__none__";
      const existing = projectMap.get(key);
      if (existing) {
        existing.totalMinutes += entry.durationMinutes;
      } else {
        projectMap.set(key, {
          projectId: entry.projectId,
          projectName: entry.project?.name ?? "No Project",
          projectColor: entry.project?.color ?? "#94a3b8",
          totalMinutes: entry.durationMinutes,
        });
      }
    }

    const mappedEntries: ReportEntry[] = entries.map((e) => ({
      id: e.id,
      entryDate: e.entryDate,
      taskName: e.taskName,
      projectName: e.project?.name ?? "No Project",
      projectColor: e.project?.color ?? "#94a3b8",
      durationMinutes: e.durationMinutes,
      startTime: e.startTime ? e.startTime.toISOString() : null,
      endTime: e.endTime ? e.endTime.toISOString() : null,
    }));

    return {
      rangeStart: start,
      rangeEnd: end,
      totalMinutes,
      byProject: Array.from(projectMap.values()).sort((a, b) => b.totalMinutes - a.totalMinutes),
      entries: mappedEntries,
    };
  },

  async generateCSV(mode: ReportMode, dateStr: string): Promise<string> {
    const report = await this.getReport(mode, dateStr);
    const headers = ["date", "project", "taskName", "durationMinutes", "durationHHMM", "startTime", "endTime"];
    const rows = report.entries.map((e) => [
      e.entryDate,
      e.projectName,
      e.taskName,
      String(e.durationMinutes),
      formatMinutesToHHMM(e.durationMinutes),
      e.startTime ? format(new Date(e.startTime), "yyyy-MM-dd HH:mm:ss") : "",
      e.endTime ? format(new Date(e.endTime), "yyyy-MM-dd HH:mm:ss") : "",
    ]);
    return generateCSVContent(headers, rows);
  },
};
