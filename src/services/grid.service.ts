import prisma from '../prisma/client';

export interface CreateGridInput {
  name: string;
  layoutType: string;
  templateUrl?: string;
}

export interface UpdateGridInput {
  name?: string;
  layoutType?: string;
  templateUrl?: string;
}

export class GridService {
  // Create new grid
  static async createGrid(data: CreateGridInput) {
    const grid = await prisma.grid.create({
      data: {
        name: data.name,
        layoutType: data.layoutType,
        templateUrl: data.templateUrl
      }
    });

    return grid;
  }

  // Get all grids
  static async getAllGrids() {
    return await prisma.grid.findMany({
      include: {
        _count: {
          select: {
            photoSessions: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }

  // Get grid by ID
  static async getGridById(id: string) {
    const grid = await prisma.grid.findUnique({
      where: { id },
      include: {
        photoSessions: {
          select: {
            id: true,
            status: true,
            createdAt: true,
            token: {
              select: {
                tokenCode: true,
                customerName: true
              }
            }
          },
          orderBy: {
            createdAt: 'desc'
          },
          take: 10
        },
        _count: {
          select: {
            photoSessions: true
          }
        }
      }
    });

    if (!grid) {
      throw new Error('Grid not found');
    }

    return grid;
  }

  // Get grids by layout type
  static async getGridsByLayoutType(layoutType: string) {
    return await prisma.grid.findMany({
      where: { layoutType },
      include: {
        _count: {
          select: {
            photoSessions: true
          }
        }
      },
      orderBy: {
        name: 'asc'
      }
    });
  }

  // Update grid
  static async updateGrid(id: string, data: UpdateGridInput) {
    const grid = await prisma.grid.findUnique({
      where: { id }
    });

    if (!grid) {
      throw new Error('Grid not found');
    }

    return await prisma.grid.update({
      where: { id },
      data: {
        name: data.name,
        layoutType: data.layoutType,
        templateUrl: data.templateUrl
      }
    });
  }

  // Delete grid
  static async deleteGrid(id: string) {
    const grid = await prisma.grid.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            photoSessions: true
          }
        }
      }
    });

    if (!grid) {
      throw new Error('Grid not found');
    }

    // Check if grid is being used
    if (grid._count.photoSessions > 0) {
      throw new Error('Cannot delete grid that is being used in photo sessions');
    }

    await prisma.grid.delete({
      where: { id }
    });

    return { message: 'Grid deleted successfully' };
  }

  // Get grid statistics
  static async getGridStats() {
    const total = await prisma.grid.count();

    // Get layout type distribution
    const grids = await prisma.grid.findMany({
      select: {
        layoutType: true
      }
    });

    const layoutTypes: { [key: string]: number } = {};
    grids.forEach((g: { layoutType: string }) => {
      layoutTypes[g.layoutType] = (layoutTypes[g.layoutType] || 0) + 1;
    });

    return {
      total,
      layoutTypes
    };
  }
}
