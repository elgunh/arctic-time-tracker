import { timeEntryRepo } from "@/lib/repositories/timeEntryRepo";
import { startTimerSchema, updateTimeEntrySchema, type StartTimerInput, type UpdateTimeEntryInput } from "@/lib/validations/timeEntry";
import { parseHHMM } from "@/lib/utils/time";

export const timeEntryService = {
  getByDate(date: string) { return timeEntryRepo.findByDate(date); },
  getActive() { return timeEntryRepo.findActive(); },
  getById(id: string) { return timeEntryRepo.findById(id); },

  async startTimer(input: StartTimerInput) {
    const data = startTimerSchema.parse(input);
    const active = await timeEntryRepo.findActive();
    if (active) {
      const now = new Date();
      const durationMinutes = active.startTime
        ? Math.floor((now.getTime() - active.startTime.getTime()) / 60000)
        : 0;
      await timeEntryRepo.update(active.id, { endTime: now, durationMinutes });
    }
    return timeEntryRepo.create({
      taskName: data.taskName,
      projectId: data.projectId,
      startTime: new Date(),
      endTime: null,
      durationMinutes: 0,
      entryDate: data.entryDate,
    });
  },

  async stopTimer(entryId: string) {
    const entry = await timeEntryRepo.findById(entryId);
    if (!entry) throw new Error("Time entry not found");
    if (entry.endTime) throw new Error("Timer is already stopped");
    const now = new Date();
    const durationMinutes = entry.startTime
      ? Math.floor((now.getTime() - entry.startTime.getTime()) / 60000)
      : 0;
    return timeEntryRepo.update(entryId, { endTime: now, durationMinutes });
  },

  async updateEntry(id: string, input: UpdateTimeEntryInput) {
    const data = updateTimeEntrySchema.parse(input);
    const updateData: { taskName?: string; projectId?: string; durationMinutes?: number; endTime?: Date | null } = {};
    if (data.taskName) updateData.taskName = data.taskName;
    if (data.projectId) updateData.projectId = data.projectId;
    if (data.durationHHMM) {
      const minutes = parseHHMM(data.durationHHMM);
      if (minutes === null) throw new Error("Invalid duration format");
      updateData.durationMinutes = minutes;
      const entry = await timeEntryRepo.findById(id);
      if (entry?.startTime) {
        updateData.endTime = new Date(entry.startTime.getTime() + minutes * 60000);
      }
    }
    return timeEntryRepo.update(id, updateData);
  },

  deleteEntry(id: string) { return timeEntryRepo.remove(id); },
};
