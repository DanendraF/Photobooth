import prisma from '../prisma/client';

export interface CreateTokenInput {
  customerName: string;
  customerWhatsapp: string;
  packageId: string;
  boothId: string;
}

export class TokenService {
  // Generate unique token code
  private static generateTokenCode(): string {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `PB-${timestamp}-${random}`;
  }

  // Create new token
  static async createToken(data: CreateTokenInput) {
    // Verify package exists
    const packageExists = await prisma.package.findUnique({
      where: { id: data.packageId }
    });

    if (!packageExists) {
      throw new Error('Package not found');
    }

    // Verify booth exists
    const boothExists = await prisma.booth.findUnique({
      where: { id: data.boothId }
    });

    if (!boothExists) {
      throw new Error('Booth not found');
    }

    // Generate unique token code
    let tokenCode = this.generateTokenCode();
    let exists = await prisma.token.findUnique({
      where: { tokenCode }
    });

    // Regenerate if code already exists (very unlikely)
    while (exists) {
      tokenCode = this.generateTokenCode();
      exists = await prisma.token.findUnique({
        where: { tokenCode }
      });
    }

    // Create token
    const token = await prisma.token.create({
      data: {
        tokenCode,
        customerName: data.customerName,
        customerWhatsapp: data.customerWhatsapp,
        packageId: data.packageId,
        boothId: data.boothId,
        status: 'pending'
      },
      include: {
        package: {
          select: {
            name: true,
            price: true,
            durationMinutes: true
          }
        },
        booth: {
          select: {
            name: true,
            location: true
          }
        }
      }
    });

    return token;
  }

  // Get all tokens with filters
  static async getAllTokens(filters?: {
    status?: string;
    boothId?: string;
    packageId?: string;
  }) {
    const where: any = {};

    if (filters?.status) {
      where.status = filters.status;
    }

    if (filters?.boothId) {
      where.boothId = filters.boothId;
    }

    if (filters?.packageId) {
      where.packageId = filters.packageId;
    }

    return await prisma.token.findMany({
      where,
      include: {
        package: {
          select: {
            name: true,
            price: true
          }
        },
        booth: {
          select: {
            name: true,
            location: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }

  // Get token by ID
  static async getTokenById(id: string) {
    const token = await prisma.token.findUnique({
      where: { id },
      include: {
        package: true,
        booth: true,
        transactions: true,
        photoSessions: {
          include: {
            photos: true,
            finalPhoto: true
          }
        }
      }
    });

    if (!token) {
      throw new Error('Token not found');
    }

    return token;
  }

  // Get token by code
  static async getTokenByCode(tokenCode: string) {
    const token = await prisma.token.findUnique({
      where: { tokenCode },
      include: {
        package: true,
        booth: true,
        transactions: true,
        photoSessions: {
          include: {
            photos: true,
            finalPhoto: true
          }
        }
      }
    });

    if (!token) {
      throw new Error('Token not found');
    }

    return token;
  }

  // Validate and use token
  static async validateToken(tokenCode: string) {
    const token = await prisma.token.findUnique({
      where: { tokenCode },
      include: {
        package: true,
        booth: true
      }
    });

    if (!token) {
      throw new Error('Token not found');
    }

    if (token.status === 'used') {
      throw new Error('Token has already been used');
    }

    if (token.status === 'expired') {
      throw new Error('Token has expired');
    }

    return {
      valid: true,
      token
    };
  }

  // Use token (mark as used)
  static async useToken(tokenCode: string) {
    const token = await prisma.token.findUnique({
      where: { tokenCode }
    });

    if (!token) {
      throw new Error('Token not found');
    }

    if (token.status === 'used') {
      throw new Error('Token has already been used');
    }

    if (token.status === 'expired') {
      throw new Error('Token has expired');
    }

    return await prisma.token.update({
      where: { tokenCode },
      data: {
        status: 'used',
        usedAt: new Date()
      },
      include: {
        package: true,
        booth: true
      }
    });
  }

  // Update token status
  static async updateTokenStatus(id: string, status: string) {
    const token = await prisma.token.findUnique({
      where: { id }
    });

    if (!token) {
      throw new Error('Token not found');
    }

    const updateData: any = { status };

    // If marking as used, set usedAt
    if (status === 'used' && !token.usedAt) {
      updateData.usedAt = new Date();
    }

    return await prisma.token.update({
      where: { id },
      data: updateData,
      include: {
        package: true,
        booth: true
      }
    });
  }

  // Delete token
  static async deleteToken(id: string) {
    const token = await prisma.token.findUnique({
      where: { id }
    });

    if (!token) {
      throw new Error('Token not found');
    }

    await prisma.token.delete({
      where: { id }
    });

    return { message: 'Token deleted successfully' };
  }

  // Get token statistics
  static async getTokenStats() {
    const [total, pending, used, expired] = await Promise.all([
      prisma.token.count(),
      prisma.token.count({ where: { status: 'pending' } }),
      prisma.token.count({ where: { status: 'used' } }),
      prisma.token.count({ where: { status: 'expired' } })
    ]);

    return {
      total,
      pending,
      used,
      expired
    };
  }
}
