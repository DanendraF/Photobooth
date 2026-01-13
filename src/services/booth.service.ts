import { prisma } from "../prisma/client";
import { CreateBoothInput, UpdateBoothInput } from "../types/booth";

export const BoothService = {
  getAll() {
    return prisma.booth.findMany({
      orderBy: { createdAt: "desc" },
    });
  },

  getById(id: string) {
    return prisma.booth.findUnique({ where: { id } });
  },

  create(data: CreateBoothInput) {
    return prisma.booth.create({ data });
  },

  update(id: string, data: UpdateBoothInput) {
    return prisma.booth.update({
      where: { id },
      data,
    });
  },

  updateStatus(id: string, status: UpdateBoothInput["status"]) {
    return prisma.booth.update({
      where: { id },
      data: { status },
    });
  },
};
