// Type definitions untuk aplikasi

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginationResult<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// User types
export interface CreateUserDto {
  name: string;
  email: string;
  password: string;
  phone?: string;
  role?: string;
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
  phone?: string;
  avatarUrl?: string;
  role?: string;
}

// Package types
export interface CreatePackageDto {
  name: string;
  price: number;
  durationMinutes: number;
  stickerCount: number;
  filterCount: number;
  photoStripCount: number;
  thumbnailUrl?: string;
  status?: string;
  benefits?: string[];
}

export interface UpdatePackageDto {
  name?: string;
  price?: number;
  durationMinutes?: number;
  stickerCount?: number;
  filterCount?: number;
  photoStripCount?: number;
  thumbnailUrl?: string;
  status?: string;
}

// Booth types
export interface CreateBoothDto {
  name: string;
  location: string;
  status?: string;
}

export interface UpdateBoothDto {
  name?: string;
  location?: string;
  status?: string;
}

// Discount types
export interface CreateDiscountDto {
  name: string;
  type: 'percentage' | 'fixed';
  value: number;
  minTransaction?: number;
  startDate: Date;
  endDate: Date;
  isLimited?: boolean;
  usageLimit?: number;
  status?: string;
  discountMode: 'all' | 'selected';
  packageIds?: string[];
}

export interface UpdateDiscountDto {
  name?: string;
  type?: 'percentage' | 'fixed';
  value?: number;
  minTransaction?: number;
  startDate?: Date;
  endDate?: Date;
  isLimited?: boolean;
  usageLimit?: number;
  status?: string;
  discountMode?: 'all' | 'selected';
  packageIds?: string[];
}

// Token types
export interface CreateTokenDto {
  tokenCode: string;
  customerName: string;
  customerWhatsapp: string;
  packageId: string;
  boothId: string;
  status?: string;
}

export interface UpdateTokenDto {
  customerName?: string;
  customerWhatsapp?: string;
  packageId?: string;
  boothId?: string;
  status?: string;
}

// Transaction types
export interface CreateTransactionDto {
  tokenId?: string;
  packageId: string;
  subtotal: number;
  discountAmount?: number;
  total: number;
  paymentMethod: string;
  status?: string;
}

// Photo Session types
export interface CreatePhotoSessionDto {
  tokenId?: string;
  packageId: string;
  boothId: string;
  gridId?: string;
  status?: string;
}

export interface UpdatePhotoSessionDto {
  startedAt?: Date;
  finishedAt?: Date;
  status?: string;
  gridId?: string;
}

// Grid types
export interface CreateGridDto {
  name: string;
  layoutType: string;
  templateUrl?: string;
}

export interface UpdateGridDto {
  name?: string;
  layoutType?: string;
  templateUrl?: string;
}

// Sticker types
export interface CreateStickerDto {
  name: string;
  stickerUrl: string;
}

export interface UpdateStickerDto {
  name?: string;
  stickerUrl?: string;
}

// Activity Log types
export interface CreateActivityLogDto {
  userId?: string;
  activityType: string;
  description: string;
  meta?: Record<string, any>;
}

// WhatsApp Log types
export interface CreateWhatsappLogDto {
  phone: string;
  message: string;
  status: string;
  response?: Record<string, any>;
}

