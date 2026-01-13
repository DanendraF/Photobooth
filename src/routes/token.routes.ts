import { Router } from 'express';
import { TokenController } from '../controllers/token.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get token statistics
router.get('/stats', TokenController.getTokenStats);

// Get all tokens
router.get('/', TokenController.getAllTokens);

// Create new token
router.post('/', TokenController.createToken);

// Get token by code (for validation)
router.get('/code/:code', TokenController.getTokenByCode);

// Validate token
router.post('/validate/:code', TokenController.validateToken);

// Use token
router.post('/use/:code', TokenController.useToken);

// Get token by ID
router.get('/:id', TokenController.getTokenById);

// Update token status
router.patch('/:id/status', TokenController.updateTokenStatus);

// Delete token (admin only)
router.delete('/:id', authorize('admin'), TokenController.deleteToken);

export default router;
