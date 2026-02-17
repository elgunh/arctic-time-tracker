"use client";

import { create } from "zustand";
import type { TimeEntry } from "@/lib/types";

interface TimerState {
  activeEntry: TimeEntry | null;
  elapsedSeconds: number;
  isRunning: boolean;
  setActiveEntry: (entry: TimeEntry | null) => void;
  tick: () => void;
  reset: () => void;
}

export const useTimerStore = create<TimerState>((set, get) => ({
  activeEntry: null,
  elapsedSeconds: 0,
  isRunning: false,

  setActiveEntry: (entry: TimeEntry | null) => {
    if (entry && entry.startTime && !entry.endTime) {
      const startMs = new Date(entry.startTime).getTime();
      const elapsed = Math.floor((Date.now() - startMs) / 1000);
      set({ activeEntry: entry, elapsedSeconds: Math.max(0, elapsed), isRunning: true });
      if (typeof window !== "undefined") localStorage.setItem("activeEntryId", entry.id);
    } else {
      set({ activeEntry: null, elapsedSeconds: 0, isRunning: false });
      if (typeof window !== "undefined") localStorage.removeItem("activeEntryId");
    }
  },

  tick: () => {
    const { activeEntry } = get();
    if (activeEntry?.startTime) {
      const startMs = new Date(activeEntry.startTime).getTime();
      const elapsed = Math.floor((Date.now() - startMs) / 1000);
      set({ elapsedSeconds: Math.max(0, elapsed) });
    }
  },

  reset: () => {
    set({ activeEntry: null, elapsedSeconds: 0, isRunning: false });
    if (typeof window !== "undefined") localStorage.removeItem("activeEntryId");
  },
}));
