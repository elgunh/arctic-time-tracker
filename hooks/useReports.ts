"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client/fetcher";
import type { ReportResult } from "@/lib/types";

export function useReports(mode: string, date: string) {
  return useQuery<ReportResult>({
    queryKey: ["reports", mode, date],
    queryFn: () => apiFetch<ReportResult>(`/api/reports?mode=${mode}&date=${date}`),
    enabled: !!mode && !!date,
  });
}
