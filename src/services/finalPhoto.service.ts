import prisma from '../prisma/client';

export interface CreateFinalPhotoInput {
  sessionId: string;
  finalUrl: string;
  width: number;
  height: number;
  size: number;
}

export interface UpdateFinalPhotoInput {
  finalUrl?: string;
  width?: number;
  height?: number;
  size?: number;
}

export class FinalPhotoService {
  // Create final photo
  static async createFinalPhoto(data: CreateFinalPhotoInput) {
    // Verify session exists
    const session = await prisma.photoSession.findUnique({
      where: { id: data.sessionId }
    });

    if (!session) {
      throw new Error('Photo session not found');
    }

    // Check if final photo already exists for this session
    const existingFinalPhoto = await prisma.finalPhoto.findUnique({
      where: { sessionId: data.sessionId }
    });

    if (existingFinalPhoto) {
      throw new Error('Final photo already exists for this session');
    }

    // Create final photo
    const finalPhoto = await prisma.finalPhoto.create({
      data: {
        sessionId: data.sessionId,
        finalUrl: data.finalUrl,
        width: data.width,
        height: data.height,
        size: data.size
      },
      include: {
        session: {
          include: {
            token: {
              select: {
                tokenCode: true,
                customerName: true,
                customerWhatsapp: true
              }
            },
            package: {
              select: {
                name: true
              }
            },
            booth: {
              select: {
                name: true,
                location: true
              }
            }
          }
        }
      }
    });

    return finalPhoto;
  }

  // Get all final photos
  static async getAllFinalPhotos(filters?: {
    sessionId?: string;
  }) {
    const where: any = {};

    if (filters?.sessionId) {
      where.sessionId = filters.sessionId;
    }

    return await prisma.finalPhoto.findMany({
      where,
      include: {
        session: {
          include: {
            token: {
              select: {
                tokenCode: true,
                customerName: true
              }
            },
            booth: {
              select: {
                name: true,
                location: true
              }
            }
          }
        },
        _count: {
          select: {
            printRequests: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }

  // Get final photo by ID
  static async getFinalPhotoById(id: string) {
    const finalPhoto = await prisma.finalPhoto.findUnique({
      where: { id },
      include: {
        session: {
          include: {
            token: true,
            package: true,
            booth: true,
            photos: {
              orderBy: {
                orderIndex: 'asc'
              }
            }
          }
        },
        printRequests: {
          orderBy: {
            requestedAt: 'desc'
          }
        }
      }
    });

    if (!finalPhoto) {
      throw new Error('Final photo not found');
    }

    return finalPhoto;
  }

  // Get final photo by session
  static async getFinalPhotoBySession(sessionId: string) {
    const session = await prisma.photoSession.findUnique({
      where: { id: sessionId }
    });

    if (!session) {
      throw new Error('Photo session not found');
    }

    const finalPhoto = await prisma.finalPhoto.findUnique({
      where: { sessionId },
      include: {
        session: {
          include: {
            token: true,
            package: true,
            booth: true,
            photos: {
              orderBy: {
                orderIndex: 'asc'
              }
            }
          }
        },
        printRequests: true
      }
    });

    if (!finalPhoto) {
      throw new Error('Final photo not found for this session');
    }

    return finalPhoto;
  }

  // Update final photo
  static async updateFinalPhoto(id: string, data: UpdateFinalPhotoInput) {
    const finalPhoto = await prisma.finalPhoto.findUnique({
      where: { id }
    });

    if (!finalPhoto) {
      throw new Error('Final photo not found');
    }

    return await prisma.finalPhoto.update({
      where: { id },
      data: {
        finalUrl: data.finalUrl,
        width: data.width,
        height: data.height,
        size: data.size
      },
      include: {
        session: true
      }
    });
  }

  // Delete final photo
  static async deleteFinalPhoto(id: string) {
    const finalPhoto = await prisma.finalPhoto.findUnique({
      where: { id }
    });

    if (!finalPhoto) {
      throw new Error('Final photo not found');
    }

    await prisma.finalPhoto.delete({
      where: { id }
    });

    return { message: 'Final photo deleted successfully' };
  }

  // Get final photo statistics
  static async getFinalPhotoStats() {
    const total = await prisma.finalPhoto.count();

    // Get total size of all final photos
    const finalPhotos = await prisma.finalPhoto.findMany({
      select: {
        size: true
      }
    });

    const totalSize = finalPhotos.reduce((sum: number, fp: { size: number }) => sum + fp.size, 0);

    // Get average dimensions
    const photosWithDimensions = await prisma.finalPhoto.findMany({
      select: {
        width: true,
        height: true
      }
    });

    const avgWidth = photosWithDimensions.length > 0
      ? photosWithDimensions.reduce((sum: number, fp: { width: number }) => sum + fp.width, 0) / photosWithDimensions.length
      : 0;

    const avgHeight = photosWithDimensions.length > 0
      ? photosWithDimensions.reduce((sum: number, fp: { height: number }) => sum + fp.height, 0) / photosWithDimensions.length
      : 0;

    return {
      total,
      totalSize,
      averageDimensions: {
        width: Math.round(avgWidth),
        height: Math.round(avgHeight)
      }
    };
  }
}
