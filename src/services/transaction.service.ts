import { prisma } from "../prisma/client";
import { CreateTransactionInput } from "../types/transaction";
import {
  generateInvoiceCode,
  generateTokenCode,
} from "../utils/code-generator";

export const TransactionService = {
  async create(data: CreateTransactionInput) {
    const {
      packageId,
      boothId,
      customerName,
      customerWhatsapp,
      discountId,
      paymentMethod,
      createdById,
    } = data;

    const pkg = await prisma.package.findUnique({
      where: { id: packageId },
    });
    if (!pkg) throw new Error("Package not found");

    const subtotal = pkg.price;
    let discountAmount = 0;

    if (discountId) {
      const discount = await prisma.discount.findUnique({
        where: { id: discountId },
      });

      if (discount) {
        discountAmount =
          discount.type === "percentage"
            ? subtotal * (discount.value / 100)
            : discount.value;
      }
    }

    const total = Math.max(subtotal - discountAmount, 0);

    const transaction = await prisma.transaction.create({
      data: {
        invoiceCode: generateInvoiceCode(),
        packageId,
        subtotal,
        discountAmount: Math.floor(discountAmount),
        total,
        paymentMethod,
        createdById,
        status: "paid",
      },
    });

    const token = await prisma.token.create({
      data: {
        tokenCode: generateTokenCode(),
        customerName,
        customerWhatsapp,
        packageId,
        boothId,
        status: "pending",
      },
    });

    await prisma.transaction.update({
      where: { id: transaction.id },
      data: { tokenId: token.id },
    });

    return { transaction, token };
  },

  getAll() {
    return prisma.transaction.findMany({
      include: {
        package: true,
        token: true,
      },
      orderBy: { createdAt: "desc" },
    });
  },

  getById(id: string) {
    return prisma.transaction.findUnique({
      where: { id },
      include: {
        package: true,
        token: true,
      },
    });
  },
};
