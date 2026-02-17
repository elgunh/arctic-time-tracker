import { prisma } from "@/lib/db/prisma";

export const projectRepo = {
  findAll() {
    return prisma.project.findMany({ orderBy: { name: "asc" } });
  },
  findById(id: string) {
    return prisma.project.findUnique({ where: { id } });
  },
  create(data: { name: string; color: string }) {
    return prisma.project.create({ data });
  },
  update(id: string, data: { name?: string; color?: string }) {
    return prisma.project.update({ where: { id }, data });
  },
  remove(id: string) {
    return prisma.project.delete({ where: { id } });
  },
};
