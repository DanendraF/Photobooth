import prisma from '../prisma/client';

export interface CreatePhotoSessionInput {
  tokenId?: string;
  packageId: string;
  boothId: string;
  gridId?: string;
}

export interface UpdatePhotoSessionInput {
  gridId?: string;
  status?: string;
  startedAt?: Date;
  finishedAt?: Date;
}

export class PhotoSessionService {
  // Create new photo session
  static async createSession(data: CreatePhotoSessionInput) {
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

    // Verify token if provided
    if (data.tokenId) {
      const token = await prisma.token.findUnique({
        where: { id: data.tokenId }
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
    }

    // Verify grid if provided
    if (data.gridId) {
      const grid = await prisma.grid.findUnique({
        where: { id: data.gridId }
      });

      if (!grid) {
        throw new Error('Grid not found');
      }
    }

    // Create photo session
    const session = await prisma.photoSession.create({
      data: {
        tokenId: data.tokenId,
        packageId: data.packageId,
        boothId: data.boothId,
        gridId: data.gridId,
        status: 'pending'
      },
      include: {
        token: true,
        package: true,
        booth: true,
        grid: true
      }
    });

    return session;
  }

  // Get all photo sessions
  static async getAllSessions(filters?: {
    status?: string;
    boothId?: string;
    tokenId?: string;
  }) {
    const where: any = {};

    if (filters?.status) {
      where.status = filters.status;
    }

    if (filters?.boothId) {
      where.boothId = filters.boothId;
    }

    if (filters?.tokenId) {
      where.tokenId = filters.tokenId;
    }

    return await prisma.photoSession.findMany({
      where,
      include: {
        token: {
          select: {
            tokenCode: true,
            customerName: true
          }
        },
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
        },
        grid: {
          select: {
            name: true,
            layoutType: true
          }
        },
        _count: {
          select: {
            photos: true,
            sessionStickers: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }

  // Get session by ID
  static async getSessionById(id: string) {
    const session = await prisma.photoSession.findUnique({
      where: { id },
      include: {
        token: true,
        package: true,
        booth: true,
        grid: true,
        photos: {
          orderBy: {
            orderIndex: 'asc'
          }
        },
        finalPhoto: true,
        sessionStickers: {
          include: {
            sticker: true
          }
        },
        printRequests: true
      }
    });

    if (!session) {
      throw new Error('Photo session not found');
    }

    return session;
  }

  // Update session
  static async updateSession(id: string, data: UpdatePhotoSessionInput) {
    const session = await prisma.photoSession.findUnique({
      where: { id }
    });

    if (!session) {
      throw new Error('Photo session not found');
    }

    // Verify grid if updating
    if (data.gridId) {
      const grid = await prisma.grid.findUnique({
        where: { id: data.gridId }
      });

      if (!grid) {
        throw new Error('Grid not found');
      }
    }

    return await prisma.photoSession.update({
      where: { id },
      data: {
        gridId: data.gridId,
        status: data.status,
        startedAt: data.startedAt,
        finishedAt: data.finishedAt
      },
      include: {
        token: true,
        package: true,
        booth: true,
        grid: true,
        photos: true,
        finalPhoto: true
      }
    });
  }

  // Start session
  static async startSession(id: string) {
    const session = await prisma.photoSession.findUnique({
      where: { id }
    });

    if (!session) {
      throw new Error('Photo session not found');
    }

    if (session.status !== 'pending') {
      throw new Error('Session has already been started');
    }

    return await prisma.photoSession.update({
      where: { id },
      data: {
        status: 'in_progress',
        startedAt: new Date()
      },
      include: {
        token: true,
        package: true,
        booth: true,
        grid: true
      }
    });
  }

  // Complete session
  static async completeSession(id: string) {
    const session = await prisma.photoSession.findUnique({
      where: { id }
    });

    if (!session) {
      throw new Error('Photo session not found');
    }

    if (session.status === 'completed') {
      throw new Error('Session is already completed');
    }

    return await prisma.photoSession.update({
      where: { id },
      data: {
        status: 'completed',
        finishedAt: new Date()
      },
      include: {
        token: true,
        package: true,
        booth: true,
        grid: true,
        photos: true,
        finalPhoto: true
      }
    });
  }

  // Delete session
  static async deleteSession(id: string) {
    const session = await prisma.photoSession.findUnique({
      where: { id }
    });

    if (!session) {
      throw new Error('Photo session not found');
    }

    await prisma.photoSession.delete({
      where: { id }
    });

    return { message: 'Photo session deleted successfully' };
  }

  // Get session statistics
  static async getSessionStats() {
    const [total, pending, inProgress, completed] = await Promise.all([
      prisma.photoSession.count(),
      prisma.photoSession.count({ where: { status: 'pending' } }),
      prisma.photoSession.count({ where: { status: 'in_progress' } }),
      prisma.photoSession.count({ where: { status: 'completed' } })
    ]);

    return {
      total,
      pending,
      inProgress,
      completed
    };
  }
}
