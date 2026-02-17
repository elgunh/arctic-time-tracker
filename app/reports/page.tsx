"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { PeriodPicker } from "@/components/PeriodPicker";
import { ReportSummary } from "@/components/ReportSummary";
import { ReportTable } from "@/components/ReportTable";
import { useReports } from "@/hooks/useReports";
import { getLocalDateString } from "@/lib/utils/dates";

export default function ReportsPage() {
  const [mode, setMode] = useState<"day" | "week" | "month">("day");
  const [date, setDate] = useState(getLocalDateString());
  const { data: report, isLoading, error } = useReports(mode, date);

  const handleExportCSV = () => { window.open(`/api/reports/csv?mode=${mode}&date=${date}`, "_blank"); };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="mt-1 text-sm text-gray-500">View time summaries and export data.</p>
        </div>
        <button onClick={handleExportCSV} disabled={!report || report.entries.length === 0}
          className="flex items-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50">
          <Download className="h-4 w-4" /> Export CSV
        </button>
      </div>
      <PeriodPicker mode={mode} date={date} onModeChange={setMode} onDateChange={setDate} />
      {isLoading && <div className="flex items-center justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-gray-400" /></div>}
      {error && <p className="py-8 text-center text-sm text-red-500">Failed to load report. Please try again.</p>}
      {report && (
        <div className="space-y-6">
          <ReportSummary totalMinutes={report.totalMinutes} byProject={report.byProject} rangeStart={report.rangeStart} rangeEnd={report.rangeEnd} />
          <div>
            <h2 className="mb-3 text-sm font-semibold text-gray-700">Entries Detail</h2>
            <ReportTable entries={report.entries} />
          </div>
        </div>
      )}
    </div>
  );
}
