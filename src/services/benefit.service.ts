import { prisma } from "../prisma/client";

export const BenefitService = {
  create(packageId: string, label: string) {
    return prisma.benefit.create({
      data: { packageId, label },
    });
  },

  delete(id: string) {
    return prisma.benefit.delete({ where: { id } });
  },
};
