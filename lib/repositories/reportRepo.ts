import { prisma } from "@/lib/db/prisma";

export const reportRepo = {
  getEntriesInRange(startDate: string, endDate: string) {
    return prisma.timeEntry.findMany({
      where: { entryDate: { gte: startDate, lte: endDate }, endTime: { not: null } },
      include: { project: true },
      orderBy: [{ entryDate: "asc" }, { startTime: "asc" }],
    });
  },
};
