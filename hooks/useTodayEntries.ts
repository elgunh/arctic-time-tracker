"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client/fetcher";
import type { TimeEntry } from "@/lib/types";
import { getLocalDateString } from "@/lib/utils/dates";

export function useTodayEntries() {
  const today = getLocalDateString();
  return useQuery<TimeEntry[]>({
    queryKey: ["time-entries", today],
    queryFn: () => apiFetch<TimeEntry[]>(`/api/time-entries?date=${today}`),
  });
}
