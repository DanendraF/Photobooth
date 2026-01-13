import { Router } from 'express';
import { PhotoController } from '../controllers/photo.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get all photos
router.get('/', PhotoController.getAllPhotos);

// Create single photo
router.post('/', PhotoController.createPhoto);

// Create bulk photos
router.post('/bulk', PhotoController.createBulkPhotos);

// Get photos by session
router.get('/session/:sessionId', PhotoController.getPhotosBySession);

// Get photo count by session
router.get('/session/:sessionId/count', PhotoController.getPhotoCount);

// Delete photos by session
router.delete('/session/:sessionId', authorize('admin'), PhotoController.deletePhotosBySession);

// Get photo by ID
router.get('/:id', PhotoController.getPhotoById);

// Update photo
router.put('/:id', PhotoController.updatePhoto);

// Delete photo
router.delete('/:id', authorize('admin'), PhotoController.deletePhoto);

export default router;
