"use client";

import { useEffect } from "react";
import { Square, Timer } from "lucide-react";
import { useTimerStore } from "@/store/timerStore";
import { useActiveEntry } from "@/hooks/useActiveEntry";
import { useStopTimer } from "@/hooks/useStopTimer";
import { formatElapsedSeconds } from "@/lib/utils/time";

export function TimerBar() {
  useActiveEntry();
  const { activeEntry, elapsedSeconds, isRunning, tick } = useTimerStore();
  const stopTimer = useStopTimer();

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => tick(), 1000);
    return () => clearInterval(interval);
  }, [isRunning, tick]);

  const handleStop = () => {
    if (activeEntry) stopTimer.mutate(activeEntry.id);
  };

  if (!isRunning || !activeEntry) {
    return (
      <div className="sticky top-0 z-50 border-b border-gray-200 bg-gray-50 shadow-sm">
        <div className="mx-auto flex h-12 max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Timer className="h-4 w-4" />
            <span>No timer running</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="sticky top-0 z-50 border-b border-green-200 bg-green-50 shadow-sm">
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
            <span className="font-mono text-lg font-semibold text-green-800">
              {formatElapsedSeconds(elapsedSeconds)}
            </span>
          </div>
          <span className="text-sm font-medium text-gray-700">{activeEntry.taskName}</span>
          {activeEntry.project && (
            <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium text-white"
              style={{ backgroundColor: activeEntry.project.color }}>
              {activeEntry.project.name}
            </span>
          )}
        </div>
        <button onClick={handleStop} disabled={stopTimer.isPending}
          className="flex items-center gap-1.5 rounded-md bg-red-500 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-red-600 disabled:opacity-50">
          <Square className="h-3.5 w-3.5" />
          Stop
        </button>
      </div>
    </div>
  );
}
