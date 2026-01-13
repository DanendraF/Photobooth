import { Router } from 'express';
import { PhotoSessionController } from '../controllers/photoSession.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get session statistics
router.get('/stats', PhotoSessionController.getSessionStats);

// Get all sessions
router.get('/', PhotoSessionController.getAllSessions);

// Create new session
router.post('/', PhotoSessionController.createSession);

// Start session
router.post('/:id/start', PhotoSessionController.startSession);

// Complete session
router.post('/:id/complete', PhotoSessionController.completeSession);

// Get session by ID
router.get('/:id', PhotoSessionController.getSessionById);

// Update session
router.put('/:id', PhotoSessionController.updateSession);

// Delete session (admin only)
router.delete('/:id', authorize('admin'), PhotoSessionController.deleteSession);

export default router;
