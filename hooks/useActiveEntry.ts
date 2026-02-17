"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { apiFetch } from "@/lib/api-client/fetcher";
import type { TimeEntry } from "@/lib/types";
import { useTimerStore } from "@/store/timerStore";

export function useActiveEntry() {
  const setActiveEntry = useTimerStore((s) => s.setActiveEntry);
  const query = useQuery<TimeEntry | null>({
    queryKey: ["active-entry"],
    queryFn: () => apiFetch<TimeEntry | null>("/api/time-entries/active"),
    refetchOnWindowFocus: true,
  });
  useEffect(() => {
    if (query.data !== undefined) setActiveEntry(query.data);
  }, [query.data, setActiveEntry]);
  return query;
}
