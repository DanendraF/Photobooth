import { prisma } from "../prisma/client";
import {
  CreatePackageInput,
  UpdatePackageInput,
} from "../types/package";

export const PackageService = {
  getAll() {
    return prisma.package.findMany({
      where: { status: "active" },
      include: { benefits: true },
      orderBy: { createdAt: "desc" },
    });
  },

  getById(id: string) {
    return prisma.package.findUnique({
      where: { id },
      include: { benefits: true },
    });
  },

  create(data: CreatePackageInput) {
    return prisma.package.create({ data });
  },

  update(id: string, data: UpdatePackageInput) {
    return prisma.package.update({
      where: { id },
      data,
    });
  },

  softDelete(id: string) {
    return prisma.package.update({
      where: { id },
      data: { status: "inactive" },
    });
  },
};
