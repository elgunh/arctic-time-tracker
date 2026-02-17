import { prisma } from "@/lib/db/prisma";

export const taskNameRepo = {
  async searchDistinct(query: string, limit: number = 10): Promise<string[]> {
    const results = await prisma.timeEntry.findMany({
      where: { taskName: { contains: query, mode: "insensitive" } },
      select: { taskName: true },
      distinct: ["taskName"],
      orderBy: { createdAt: "desc" },
      take: limit,
    });
    return results.map((r) => r.taskName);
  },
};
