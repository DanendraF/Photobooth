import { Router } from 'express';
import {
  getAllDiscounts,
  getDiscountById,
  createDiscount,
  updateDiscount,
  deleteDiscount,
  getVoucherCodes,
} from '../controllers/discount.controller';
import { validate } from '../utils/validation';
import { z } from 'zod';

const router = Router();

// Validation schemas
const createDiscountSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Nama diskon & voucher wajib diisi'),
    type: z.enum(['percentage', 'fixed'], {
      message: 'Jenis diskon harus percentage atau fixed',
    }),
    value: z.union([z.number(), z.string()]).refine((val) => {
      const num = typeof val === 'string' ? parseFloat(val) : val;
      return !isNaN(num) && num > 0;
    }, 'Nilai diskon harus positif'),
    minTransaction: z.union([z.number(), z.string(), z.null()]).optional().nullable(),
    startDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
      message: 'Format tanggal mulai tidak valid',
    }),
    endDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
      message: 'Format tanggal berakhir tidak valid',
    }),
    isLimited: z.union([z.boolean(), z.string()]).default(false),
    usageLimit: z.union([z.number(), z.string(), z.null()]).optional().nullable(),
    status: z.enum(['active', 'inactive']).default('active'),
    discountMode: z.enum(['all', 'selected', 'voucher'], {
      message: 'Tipe diskon harus all, selected, atau voucher',
    }),
    packageIds: z.array(z.string().uuid('ID paket tidak valid')).optional(),
    voucherCode: z.string().optional(),
  }),
});

const updateDiscountSchema = z.object({
  params: z.object({
    id: z.string().uuid('ID diskon tidak valid'),
  }),
  body: z.object({
    name: z.string().min(1).optional(),
    type: z.enum(['percentage', 'fixed']).optional(),
    value: z.union([z.number(), z.string()]).optional(),
    minTransaction: z.union([z.number(), z.string(), z.null()]).optional().nullable(),
    startDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
      message: 'Format tanggal tidak valid',
    }).optional(),
    endDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
      message: 'Format tanggal tidak valid',
    }).optional(),
    isLimited: z.union([z.boolean(), z.string()]).optional(),
    usageLimit: z.union([z.number(), z.string(), z.null()]).optional().nullable(),
    status: z.enum(['active', 'inactive']).optional(),
    discountMode: z.enum(['all', 'selected', 'voucher']).optional(),
    packageIds: z.array(z.string().uuid()).optional(),
    voucherCode: z.string().optional(),
  }),
});

const getDiscountByIdSchema = z.object({
  params: z.object({
    id: z.string().uuid('ID diskon tidak valid'),
  }),
});

const deleteDiscountSchema = z.object({
  params: z.object({
    id: z.string().uuid('ID diskon tidak valid'),
  }),
});

const getVoucherCodesSchema = z.object({
  params: z.object({
    id: z.string().uuid('ID diskon tidak valid'),
  }),
});

// Routes
router.get('/', getAllDiscounts);
router.get('/:id', validate(getDiscountByIdSchema), getDiscountById);
router.post('/', validate(createDiscountSchema), createDiscount);
router.put('/:id', validate(updateDiscountSchema), updateDiscount);
router.delete('/:id', validate(deleteDiscountSchema), deleteDiscount);
router.get('/:id/voucher-codes', validate(getVoucherCodesSchema), getVoucherCodes);

export default router;

