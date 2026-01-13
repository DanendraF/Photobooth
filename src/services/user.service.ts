import bcrypt from 'bcryptjs';
import prisma from '../prisma/client';

export interface UpdateUserInput {
  name?: string;
  email?: string;
  phone?: string;
  avatarUrl?: string;
  role?: string;
  password?: string;
}

export class UserService {
  // Get all users
  static async getAllUsers() {
    return await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        avatarUrl: true,
        createdAt: true,
        updatedAt: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
  }

  // Get user by ID
  static async getUserById(id: string) {
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        avatarUrl: true,
        createdAt: true,
        updatedAt: true,
        _count: {
          select: {
            transactions: true,
            activityLogs: true
          }
        }
      }
    });

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }

  // Update user
  static async updateUser(id: string, data: UpdateUserInput) {
    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { id }
    });

    if (!existingUser) {
      throw new Error('User not found');
    }

    // If email is being updated, check if it's already taken
    if (data.email && data.email !== existingUser.email) {
      const emailExists = await prisma.user.findUnique({
        where: { email: data.email }
      });

      if (emailExists) {
        throw new Error('Email already in use');
      }
    }

    // Prepare update data
    const updateData: any = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      avatarUrl: data.avatarUrl,
      role: data.role
    };

    // Hash password if provided
    if (data.password) {
      updateData.passwordHash = await bcrypt.hash(data.password, 10);
    }

    // Update user
    const user = await prisma.user.update({
      where: { id },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        avatarUrl: true,
        createdAt: true,
        updatedAt: true
      }
    });

    return user;
  }

  // Delete user
  static async deleteUser(id: string) {
    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { id }
    });

    if (!user) {
      throw new Error('User not found');
    }

    // Delete user
    await prisma.user.delete({
      where: { id }
    });

    return { message: 'User deleted successfully' };
  }

  // Get user statistics
  static async getUserStats(id: string) {
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        _count: {
          select: {
            transactions: true,
            activityLogs: true
          }
        }
      }
    });

    if (!user) {
      throw new Error('User not found');
    }

    // Get total transaction amount
    const transactions = await prisma.transaction.findMany({
      where: { createdById: id },
      select: {
        total: true
      }
    });

    const totalRevenue = transactions.reduce((sum: number, t: { total: number }) => sum + t.total, 0);

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      stats: {
        totalTransactions: user._count.transactions,
        totalRevenue,
        totalActivityLogs: user._count.activityLogs
      }
    };
  }
}
