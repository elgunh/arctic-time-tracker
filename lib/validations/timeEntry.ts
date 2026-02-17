import { z } from "zod";

export const startTimerSchema = z.object({
  taskName: z.string().min(1, "Task name is required").max(200),
  projectId: z.string().min(1, "Project is required"),
  entryDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD"),
});

export const stopTimerSchema = z.object({
  entryId: z.string().min(1, "Entry ID is required"),
});

export const updateTimeEntrySchema = z.object({
  taskName: z.string().min(1).max(200).optional(),
  projectId: z.string().min(1).optional(),
  durationHHMM: z.string().regex(/^\d{1,4}:\d{2}$/, "Duration must be in hh:mm format").optional(),
});

export type StartTimerInput = z.infer<typeof startTimerSchema>;
export type StopTimerInput = z.infer<typeof stopTimerSchema>;
export type UpdateTimeEntryInput = z.infer<typeof updateTimeEntrySchema>;
