"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client/fetcher";
import type { TimeEntry } from "@/lib/types";
import { useTimerStore } from "@/store/timerStore";
import { getLocalDateString } from "@/lib/utils/dates";

export function useStartTimer() {
  const queryClient = useQueryClient();
  const setActiveEntry = useTimerStore((s) => s.setActiveEntry);
  return useMutation({
    mutationFn: (data: { taskName: string; projectId: string }) =>
      apiFetch<TimeEntry>("/api/time-entries/start", {
        method: "POST",
        body: JSON.stringify({ ...data, entryDate: getLocalDateString() }),
      }),
    onSuccess: (entry) => {
      setActiveEntry(entry);
      queryClient.invalidateQueries({ queryKey: ["active-entry"] });
      queryClient.invalidateQueries({ queryKey: ["time-entries"] });
    },
  });
}
