"use client";

import { useState } from "react";
import { Play, Square } from "lucide-react";
import { TaskNameAutocomplete } from "./TaskNameAutocomplete";
import { ProjectSelect } from "./ProjectSelect";
import { useTimerStore } from "@/store/timerStore";
import { useStartTimer } from "@/hooks/useStartTimer";
import { useStopTimer } from "@/hooks/useStopTimer";

export function TimerControls() {
  const [taskName, setTaskName] = useState("");
  const [projectId, setProjectId] = useState("");
  const [error, setError] = useState("");
  const { activeEntry, isRunning } = useTimerStore();
  const startTimer = useStartTimer();
  const stopTimer = useStopTimer();

  const handleStart = () => {
    setError("");
    if (!taskName.trim()) { setError("Please enter a task name"); return; }
    if (!projectId) { setError("Please select a project"); return; }
    startTimer.mutate({ taskName: taskName.trim(), projectId }, {
      onSuccess: () => { setTaskName(""); setProjectId(""); },
      onError: (err) => setError(err.message),
    });
  };

  const handleStop = () => {
    if (activeEntry) stopTimer.mutate(activeEntry.id, { onError: (err) => setError(err.message) });
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <TaskNameAutocomplete value={taskName} onChange={setTaskName} className="flex-1" />
        <ProjectSelect value={projectId} onChange={setProjectId} className="sm:w-48" />
        {isRunning ? (
          <button onClick={handleStop} disabled={stopTimer.isPending}
            className="flex items-center justify-center gap-2 rounded-md bg-red-500 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-red-600 disabled:opacity-50">
            <Square className="h-4 w-4" /> Stop
          </button>
        ) : (
          <button onClick={handleStart} disabled={startTimer.isPending}
            className="flex items-center justify-center gap-2 rounded-md bg-blue-500 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-600 disabled:opacity-50">
            <Play className="h-4 w-4" /> Start
          </button>
        )}
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
