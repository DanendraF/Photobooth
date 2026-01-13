import { Router } from 'express';
import { FinalPhotoController } from '../controllers/finalPhoto.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get final photo statistics
router.get('/stats', FinalPhotoController.getFinalPhotoStats);

// Get all final photos
router.get('/', FinalPhotoController.getAllFinalPhotos);

// Create final photo
router.post('/', FinalPhotoController.createFinalPhoto);

// Get final photo by session
router.get('/session/:sessionId', FinalPhotoController.getFinalPhotoBySession);

// Get final photo by ID
router.get('/:id', FinalPhotoController.getFinalPhotoById);

// Update final photo
router.put('/:id', FinalPhotoController.updateFinalPhoto);

// Delete final photo (admin only)
router.delete('/:id', authorize('admin'), FinalPhotoController.deleteFinalPhoto);

export default router;
