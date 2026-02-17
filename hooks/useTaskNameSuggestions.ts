"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api-client/fetcher";

export function useTaskNameSuggestions(query: string) {
  return useQuery<string[]>({
    queryKey: ["task-names", query],
    queryFn: () => apiFetch<string[]>(`/api/task-names?q=${encodeURIComponent(query)}`),
    enabled: query.length > 0,
    staleTime: 10 * 1000,
  });
}
