import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

// Public routes
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);
router.post('/verify', AuthController.verifyToken);

// Protected routes
router.get('/profile', authenticate, AuthController.getProfile);

export default router;
