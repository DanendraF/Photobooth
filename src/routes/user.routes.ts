import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get all users (admin only)
router.get('/', authorize('admin'), UserController.getAllUsers);

// Get user by ID
router.get('/:id', UserController.getUserById);

// Get user statistics
router.get('/:id/stats', UserController.getUserStats);

// Update user (admin or self)
router.put('/:id', UserController.updateUser);

// Delete user (admin only)
router.delete('/:id', authorize('admin'), UserController.deleteUser);

export default router;
