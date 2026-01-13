import { Request, Response } from 'express';
import { UserService } from '../services/user.service';

export class UserController {
  // Get all users
  static async getAllUsers(req: Request, res: Response) {
    try {
      const users = await UserService.getAllUsers();

      res.json({
        success: true,
        data: users
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch users';
      res.status(500).json({
        success: false,
        message
      });
    }
  }

  // Get user by ID
  static async getUserById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user = await UserService.getUserById(id);

      res.json({
        success: true,
        data: user
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'User not found';
      res.status(404).json({
        success: false,
        message
      });
    }
  }

  // Update user
  static async updateUser(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const user = await UserService.updateUser(id, updateData);

      res.json({
        success: true,
        message: 'User updated successfully',
        data: user
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update user';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Delete user
  static async deleteUser(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const result = await UserService.deleteUser(id);

      res.json({
        success: true,
        message: result.message
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete user';
      res.status(404).json({
        success: false,
        message
      });
    }
  }

  // Get user statistics
  static async getUserStats(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const stats = await UserService.getUserStats(id);

      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'User not found';
      res.status(404).json({
        success: false,
        message
      });
    }
  }
}
