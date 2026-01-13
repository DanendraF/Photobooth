import prisma from '../prisma/client';

export interface CreatePhotoInput {
  sessionId: string;
  photoUrl: string;
  orderIndex: number;
}

export interface UpdatePhotoInput {
  photoUrl?: string;
  orderIndex?: number;
}

export class PhotoService {
  // Create new photo
  static async createPhoto(data: CreatePhotoInput) {
    // Verify session exists
    const session = await prisma.photoSession.findUnique({
      where: { id: data.sessionId }
    });

    if (!session) {
      throw new Error('Photo session not found');
    }

    // Create photo
    const photo = await prisma.photo.create({
      data: {
        sessionId: data.sessionId,
        photoUrl: data.photoUrl,
        orderIndex: data.orderIndex
      },
      include: {
        session: {
          select: {
            id: true,
            status: true,
            token: {
              select: {
                tokenCode: true,
                customerName: true
              }
            }
          }
        }
      }
    });

    return photo;
  }

  // Bulk create photos
  static async createBulkPhotos(sessionId: string, photos: { photoUrl: string; orderIndex: number }[]) {
    // Verify session exists
    const session = await prisma.photoSession.findUnique({
      where: { id: sessionId }
    });

    if (!session) {
      throw new Error('Photo session not found');
    }

    // Create photos
    const photoData = photos.map(p => ({
      sessionId,
      photoUrl: p.photoUrl,
      orderIndex: p.orderIndex
    }));

    await prisma.photo.createMany({
      data: photoData
    });

    // Return all photos for the session
    return await prisma.photo.findMany({
      where: { sessionId },
      orderBy: {
        orderIndex: 'asc'
      }
    });
  }

  // Get all photos
  static async getAllPhotos(filters?: {
    sessionId?: string;
  }) {
    const where: any = {};

    if (filters?.sessionId) {
      where.sessionId = filters.sessionId;
    }

    return await prisma.photo.findMany({
      where,
      include: {
        session: {
          select: {
            id: true,
            status: true,
            token: {
              select: {
                tokenCode: true,
                customerName: true
              }
            }
          }
        }
      },
      orderBy: [
        { sessionId: 'desc' },
        { orderIndex: 'asc' }
      ]
    });
  }

  // Get photos by session
  static async getPhotosBySession(sessionId: string) {
    const session = await prisma.photoSession.findUnique({
      where: { id: sessionId }
    });

    if (!session) {
      throw new Error('Photo session not found');
    }

    return await prisma.photo.findMany({
      where: { sessionId },
      orderBy: {
        orderIndex: 'asc'
      }
    });
  }

  // Get photo by ID
  static async getPhotoById(id: string) {
    const photo = await prisma.photo.findUnique({
      where: { id },
      include: {
        session: {
          include: {
            token: true,
            package: true,
            booth: true
          }
        }
      }
    });

    if (!photo) {
      throw new Error('Photo not found');
    }

    return photo;
  }

  // Update photo
  static async updatePhoto(id: string, data: UpdatePhotoInput) {
    const photo = await prisma.photo.findUnique({
      where: { id }
    });

    if (!photo) {
      throw new Error('Photo not found');
    }

    return await prisma.photo.update({
      where: { id },
      data: {
        photoUrl: data.photoUrl,
        orderIndex: data.orderIndex
      },
      include: {
        session: true
      }
    });
  }

  // Delete photo
  static async deletePhoto(id: string) {
    const photo = await prisma.photo.findUnique({
      where: { id }
    });

    if (!photo) {
      throw new Error('Photo not found');
    }

    await prisma.photo.delete({
      where: { id }
    });

    return { message: 'Photo deleted successfully' };
  }

  // Delete all photos in a session
  static async deletePhotosBySession(sessionId: string) {
    const session = await prisma.photoSession.findUnique({
      where: { id: sessionId }
    });

    if (!session) {
      throw new Error('Photo session not found');
    }

    const result = await prisma.photo.deleteMany({
      where: { sessionId }
    });

    return {
      message: 'Photos deleted successfully',
      count: result.count
    };
  }

  // Get photo count by session
  static async getPhotoCount(sessionId: string) {
    return await prisma.photo.count({
      where: { sessionId }
    });
  }
}
