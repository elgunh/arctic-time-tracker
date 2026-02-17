"use client";

import { useState } from "react";
import { Pencil, Trash2, Check, X } from "lucide-react";
import type { TimeEntry } from "@/lib/types";
import { formatMinutesToHHMM } from "@/lib/utils/time";
import { useUpdateTimeEntry, useDeleteTimeEntry } from "@/hooks/useTimeEntryMutations";
import { useProjects } from "@/hooks/useProjects";
import { ConfirmDialog } from "./ConfirmDialog";

interface TimeEntryRowProps { entry: TimeEntry; }

export function TimeEntryRow({ entry }: TimeEntryRowProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTaskName, setEditTaskName] = useState(entry.taskName);
  const [editProjectId, setEditProjectId] = useState(entry.projectId ?? "");
  const [editDuration, setEditDuration] = useState(formatMinutesToHHMM(entry.durationMinutes));
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [error, setError] = useState("");
  const { data: projects = [] } = useProjects();
  const updateEntry = useUpdateTimeEntry();
  const deleteEntry = useDeleteTimeEntry();
  const isRunning = !entry.endTime && entry.startTime;

  const handleSave = () => {
    setError("");
    const data: { taskName?: string; projectId?: string; durationHHMM?: string } = {};
    if (editTaskName !== entry.taskName) data.taskName = editTaskName;
    if (editProjectId !== (entry.projectId ?? "")) data.projectId = editProjectId;
    if (editDuration !== formatMinutesToHHMM(entry.durationMinutes)) data.durationHHMM = editDuration;
    if (Object.keys(data).length === 0) { setIsEditing(false); return; }
    updateEntry.mutate({ id: entry.id, data }, {
      onSuccess: () => setIsEditing(false),
      onError: (err) => setError(err.message),
    });
  };

  const handleDelete = () => {
    deleteEntry.mutate(entry.id, { onSuccess: () => setShowDeleteConfirm(false) });
  };

  const handleCancel = () => {
    setEditTaskName(entry.taskName);
    setEditProjectId(entry.projectId ?? "");
    setEditDuration(formatMinutesToHHMM(entry.durationMinutes));
    setError("");
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="rounded-md border border-blue-200 bg-blue-50 p-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input type="text" value={editTaskName} onChange={(e) => setEditTaskName(e.target.value)}
            className="flex-1 rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-blue-500 focus:outline-none" placeholder="Task name" />
          <select value={editProjectId} onChange={(e) => setEditProjectId(e.target.value)}
            className="rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-blue-500 focus:outline-none sm:w-40">
            <option value="">No project</option>
            {projects.map((p) => (<option key={p.id} value={p.id}>{p.name}</option>))}
          </select>
          {!isRunning && (
            <input type="text" value={editDuration} onChange={(e) => setEditDuration(e.target.value)}
              className="w-20 rounded-md border border-gray-300 px-2 py-1.5 text-center font-mono text-sm focus:border-blue-500 focus:outline-none" placeholder="hh:mm" />
          )}
          <div className="flex gap-1">
            <button onClick={handleSave} disabled={updateEntry.isPending}
              className="rounded-md bg-green-500 p-1.5 text-white hover:bg-green-600 disabled:opacity-50"><Check className="h-4 w-4" /></button>
            <button onClick={handleCancel}
              className="rounded-md bg-gray-400 p-1.5 text-white hover:bg-gray-500"><X className="h-4 w-4" /></button>
          </div>
        </div>
        {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
      </div>
    );
  }

  return (
    <>
      <div className="group flex items-center gap-3 rounded-md border border-gray-100 bg-white p-3 transition-colors hover:border-gray-200">
        <div className="h-8 w-1 flex-shrink-0 rounded-full" style={{ backgroundColor: entry.project?.color ?? "#94a3b8" }} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-gray-900">{entry.taskName}</p>
          <p className="text-xs text-gray-500">
            {entry.project?.name ?? "No project"}
            {entry.startTime && (<>
              {" "}&middot;{" "}
              {new Date(entry.startTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              {entry.endTime && (<>{" - "}{new Date(entry.endTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</>)}
            </>)}
          </p>
        </div>
        <span className="font-mono text-sm font-semibold text-gray-700">
          {isRunning ? "Running..." : formatMinutesToHHMM(entry.durationMinutes)}
        </span>
        <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <button onClick={() => setIsEditing(true)} className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600" title="Edit">
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button onClick={() => setShowDeleteConfirm(true)} className="rounded p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500" title="Delete">
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <ConfirmDialog open={showDeleteConfirm} title="Delete Entry"
        message={`Delete "${entry.taskName}"? This cannot be undone.`}
        onConfirm={handleDelete} onCancel={() => setShowDeleteConfirm(false)} />
    </>
  );
}
