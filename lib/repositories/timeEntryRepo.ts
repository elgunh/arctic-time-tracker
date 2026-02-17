import { prisma } from "@/lib/db/prisma";

export const timeEntryRepo = {
  findByDate(date: string) {
    return prisma.timeEntry.findMany({
      where: { entryDate: date },
      include: { project: true },
      orderBy: { createdAt: "desc" },
    });
  },
  findActive() {
    return prisma.timeEntry.findFirst({
      where: { endTime: null, startTime: { not: null } },
      include: { project: true },
    });
  },
  findById(id: string) {
    return prisma.timeEntry.findUnique({ where: { id }, include: { project: true } });
  },
  create(data: {
    taskName: string;
    projectId: string;
    startTime: Date | null;
    endTime: Date | null;
    durationMinutes: number;
    entryDate: string;
  }) {
    return prisma.timeEntry.create({ data, include: { project: true } });
  },
  update(id: string, data: {
    taskName?: string;
    projectId?: string;
    startTime?: Date | null;
    endTime?: Date | null;
    durationMinutes?: number;
  }) {
    return prisma.timeEntry.update({ where: { id }, data, include: { project: true } });
  },
  remove(id: string) {
    return prisma.timeEntry.delete({ where: { id } });
  },
  findByDateRange(startDate: string, endDate: string) {
    return prisma.timeEntry.findMany({
      where: { entryDate: { gte: startDate, lte: endDate } },
      include: { project: true },
      orderBy: { entryDate: "asc" },
    });
  },
};
