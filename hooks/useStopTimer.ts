"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client/fetcher";
import type { TimeEntry } from "@/lib/types";
import { useTimerStore } from "@/store/timerStore";

export function useStopTimer() {
  const queryClient = useQueryClient();
  const reset = useTimerStore((s) => s.reset);
  return useMutation({
    mutationFn: (entryId: string) =>
      apiFetch<TimeEntry>("/api/time-entries/stop", { method: "POST", body: JSON.stringify({ entryId }) }),
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({ queryKey: ["active-entry"] });
      queryClient.invalidateQueries({ queryKey: ["time-entries"] });
    },
  });
}
