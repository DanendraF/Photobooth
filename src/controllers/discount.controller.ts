import { Request, Response, NextFunction } from 'express';
import { prisma } from '../prisma/client';
import { sendSuccess, sendPaginated } from '../utils/response';
import { ApiError } from '../middleware/errorHandler';

// GET /api/discounts - Get all discounts with pagination
export const getAllDiscounts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const status = req.query.status as string | undefined;
    const search = req.query.search as string | undefined;

    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = {};
    if (status) {
      where.status = status;
    }
    if (search) {
      where.name = {
        contains: search,
        mode: 'insensitive',
      };
    }

    // Get discounts with relations
    const [discounts, total] = await Promise.all([
      prisma.discount.findMany({
        where,
        skip,
        take: limit,
        include: {
          discountPackages: {
            include: {
              package: {
                select: {
                  id: true,
                  name: true,
                  price: true,
                },
              },
            },
          },
          voucherCodes: {
            select: {
              id: true,
              code: true,
              isUsed: true,
              usedAt: true,
            },
          },
          _count: {
            select: {
              voucherCodes: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      prisma.discount.count({ where }),
    ]);

    return sendPaginated(res, discounts, { page, limit, total }, 'Berhasil mengambil data diskon & voucher');
  } catch (error) {
    next(error);
  }
};

// GET /api/discounts/:id - Get discount by ID
export const getDiscountById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const discount = await prisma.discount.findUnique({
      where: { id },
      include: {
        discountPackages: {
          include: {
            package: {
              select: {
                id: true,
                name: true,
                price: true,
              },
            },
          },
        },
        voucherCodes: {
          select: {
            id: true,
            code: true,
            isUsed: true,
            usedAt: true,
            createdAt: true,
          },
        },
      },
    });

    if (!discount) {
      const error: ApiError = new Error('Diskon & voucher tidak ditemukan');
      error.statusCode = 404;
      return next(error);
    }

    return sendSuccess(res, discount, 'Berhasil mengambil data diskon & voucher');
  } catch (error) {
    next(error);
  }
};

// POST /api/discounts - Create new discount
export const createDiscount = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      name,
      type,
      value,
      minTransaction,
      startDate,
      endDate,
      isLimited,
      usageLimit,
      status,
      discountMode,
      packageIds,
      voucherCode,
    } = req.body;

    // Transform value to number
    const discountValue = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(discountValue) || discountValue <= 0) {
      const error: ApiError = new Error('Nilai diskon harus positif');
      error.statusCode = 400;
      return next(error);
    }

    // Transform isLimited to boolean
    const isLimitedBool = typeof isLimited === 'string' ? isLimited === 'true' : Boolean(isLimited);

    // Transform usageLimit to number if provided
    let usageLimitNum: number | null = null;
    if (isLimitedBool && usageLimit) {
      usageLimitNum = typeof usageLimit === 'string' ? parseFloat(usageLimit) : usageLimit;
      if (isNaN(usageLimitNum as number) || (usageLimitNum as number) <= 0) {
        const error: ApiError = new Error('Limit pengguna harus positif');
        error.statusCode = 400;
        return next(error);
      }
    }

    // Transform minTransaction to number if provided
    let minTransactionNum: number | null = null;
    if (minTransaction) {
      minTransactionNum = typeof minTransaction === 'string' ? parseFloat(minTransaction) : minTransaction;
    }

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (start >= end) {
      const error: ApiError = new Error('Tanggal mulai harus sebelum tanggal berakhir');
      error.statusCode = 400;
      return next(error);
    }

    // Validate discount mode and voucher code
    if (discountMode === 'voucher' && !voucherCode) {
      const error: ApiError = new Error('Kode voucher wajib diisi untuk tipe kode voucher');
      error.statusCode = 400;
      return next(error);
    }

    // Validate isLimited and usageLimit
    if (isLimitedBool && (!usageLimitNum || usageLimitNum <= 0)) {
      const error: ApiError = new Error('Limit pengguna wajib diisi jika diskon dibatasi');
      error.statusCode = 400;
      return next(error);
    }

    // Validate packageIds if discountMode is 'selected'
    if (discountMode === 'selected' && (!packageIds || packageIds.length === 0)) {
      const error: ApiError = new Error('Pilih minimal satu paket untuk diskon terpilih');
      error.statusCode = 400;
      return next(error);
    }

    // Create discount with transaction
    const discount = await prisma.$transaction(async (tx: any) => {
      // Create discount
      const newDiscount = await tx.discount.create({
        data: {
          name,
          type,
          value: discountValue,
          minTransaction: minTransactionNum,
          startDate: start,
          endDate: end,
          isLimited: isLimitedBool,
          usageLimit: usageLimitNum,
          status: status || 'active',
          discountMode: discountMode || 'all',
        },
      });

      // Create discount packages if packageIds provided
      if (packageIds && packageIds.length > 0) {
        await tx.discountPackage.createMany({
          data: packageIds.map((packageId: string) => ({
            discountId: newDiscount.id,
            packageId,
          })),
        });
      }

      // Create voucher code if discountMode is 'voucher'
      if (discountMode === 'voucher' && voucherCode) {
        await tx.voucherCode.create({
          data: {
            discountId: newDiscount.id,
            code: voucherCode.toUpperCase(),
          },
        });
      }

      // Return discount with relations
      return await tx.discount.findUnique({
        where: { id: newDiscount.id },
        include: {
          discountPackages: {
            include: {
              package: {
                select: {
                  id: true,
                  name: true,
                  price: true,
                },
              },
            },
          },
          voucherCodes: {
            select: {
              id: true,
              code: true,
              isUsed: true,
            },
          },
        },
      });
    });

    return sendSuccess(res, discount, 'Diskon & voucher berhasil dibuat', 201);
  } catch (error: any) {
    // Handle unique constraint violation
    if (error.code === 'P2002') {
      const errorMsg: ApiError = new Error('Kode voucher sudah digunakan');
      errorMsg.statusCode = 400;
      return next(errorMsg);
    }
    next(error);
  }
};

// PUT /api/discounts/:id - Update discount
export const updateDiscount = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const {
      name,
      type,
      value,
      minTransaction,
      startDate,
      endDate,
      isLimited,
      usageLimit,
      status,
      discountMode,
      packageIds,
      voucherCode,
    } = req.body;

    // Check if discount exists
    const existingDiscount = await prisma.discount.findUnique({
      where: { id },
      include: {
        voucherCodes: true,
      },
    });

    if (!existingDiscount) {
      const error: ApiError = new Error('Diskon & voucher tidak ditemukan');
      error.statusCode = 404;
      return next(error);
    }

    // Validate dates
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);

      if (start >= end) {
        const error: ApiError = new Error('Tanggal mulai harus sebelum tanggal berakhir');
        error.statusCode = 400;
        return next(error);
      }
    }

    // Validate discount mode and voucher code
    if (discountMode === 'voucher' && voucherCode) {
      // Check if voucher code already exists (excluding current discount)
      const existingVoucher = await prisma.voucherCode.findFirst({
        where: {
          code: voucherCode.toUpperCase(),
          discountId: {
            not: id,
          },
        },
      });

      if (existingVoucher) {
        const error: ApiError = new Error('Kode voucher sudah digunakan');
        error.statusCode = 400;
        return next(error);
      }
    }

    // Transform data
    const updateData: any = {};
    if (name) updateData.name = name;
    if (type) updateData.type = type;
    if (value !== undefined) {
      const discountValue = typeof value === 'string' ? parseFloat(value) : value;
      if (!isNaN(discountValue) && discountValue > 0) {
        updateData.value = discountValue;
      }
    }
    if (minTransaction !== undefined) {
      if (minTransaction === null || minTransaction === '') {
        updateData.minTransaction = null;
      } else {
        const minTrans = typeof minTransaction === 'string' ? parseFloat(minTransaction) : minTransaction;
        if (!isNaN(minTrans)) updateData.minTransaction = minTrans;
      }
    }
    if (startDate) updateData.startDate = new Date(startDate);
    if (endDate) updateData.endDate = new Date(endDate);
    if (isLimited !== undefined) {
      const isLimitedBool = typeof isLimited === 'string' ? isLimited === 'true' : Boolean(isLimited);
      updateData.isLimited = isLimitedBool;
      if (isLimitedBool) {
        if (usageLimit !== undefined && usageLimit !== null && usageLimit !== '') {
          const usageLimitNum = typeof usageLimit === 'string' ? parseFloat(usageLimit) : usageLimit;
          if (!isNaN(usageLimitNum) && usageLimitNum > 0) {
            updateData.usageLimit = usageLimitNum;
          }
        }
      } else {
        updateData.usageLimit = null;
      }
    }
    if (status) updateData.status = status;
    if (discountMode) updateData.discountMode = discountMode;

    // Update discount with transaction
    const discount = await prisma.$transaction(async (tx: any) => {
      // Update discount
      const updatedDiscount = await tx.discount.update({
        where: { id },
        data: updateData,
      });

      // Update discount packages if packageIds provided
      if (packageIds !== undefined) {
        // Delete existing discount packages
        await tx.discountPackage.deleteMany({
          where: { discountId: id },
        });

        // Create new discount packages
        if (packageIds.length > 0) {
          await tx.discountPackage.createMany({
            data: packageIds.map((packageId: string) => ({
              discountId: id,
              packageId,
            })),
          });
        }
      }

      // Update voucher code if provided
      if (discountMode === 'voucher' && voucherCode) {
        // Check if voucher code already exists for this discount
        const existingVoucher = await tx.voucherCode.findFirst({
          where: { discountId: id },
        });

        if (existingVoucher) {
          // Update existing voucher code
          await tx.voucherCode.update({
            where: { id: existingVoucher.id },
            data: {
              code: voucherCode.toUpperCase(),
            },
          });
        } else {
          // Create new voucher code
          await tx.voucherCode.create({
            data: {
              discountId: id,
              code: voucherCode.toUpperCase(),
            },
          });
        }
      }

      // Return updated discount with relations
      return await tx.discount.findUnique({
        where: { id },
        include: {
          discountPackages: {
            include: {
              package: {
                select: {
                  id: true,
                  name: true,
                  price: true,
                },
              },
            },
          },
          voucherCodes: {
            select: {
              id: true,
              code: true,
              isUsed: true,
            },
          },
        },
      });
    });

    return sendSuccess(res, discount, 'Diskon & voucher berhasil diperbarui');
  } catch (error: any) {
    // Handle unique constraint violation
    if (error.code === 'P2002') {
      const errorMsg: ApiError = new Error('Kode voucher sudah digunakan');
      errorMsg.statusCode = 400;
      return next(errorMsg);
    }
    next(error);
  }
};

// DELETE /api/discounts/:id - Delete discount
export const deleteDiscount = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    // Check if discount exists
    const discount = await prisma.discount.findUnique({
      where: { id },
    });

    if (!discount) {
      const error: ApiError = new Error('Diskon & voucher tidak ditemukan');
      error.statusCode = 404;
      return next(error);
    }

    // Delete discount (cascade will handle related records)
    await prisma.discount.delete({
      where: { id },
    });

    return sendSuccess(res, null, 'Diskon & voucher berhasil dihapus');
  } catch (error) {
    next(error);
  }
};

// GET /api/discounts/:id/voucher-codes - Get voucher codes for a discount
export const getVoucherCodes = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    // Check if discount exists
    const discount = await prisma.discount.findUnique({
      where: { id },
    });

    if (!discount) {
      const error: ApiError = new Error('Diskon & voucher tidak ditemukan');
      error.statusCode = 404;
      return next(error);
    }

    // Get voucher codes
    const [voucherCodes, total] = await Promise.all([
      prisma.voucherCode.findMany({
        where: { discountId: id },
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      prisma.voucherCode.count({
        where: { discountId: id },
      }),
    ]);

    return sendPaginated(res, voucherCodes, { page, limit, total }, 'Berhasil mengambil data kode voucher');
  } catch (error) {
    next(error);
  }
};

