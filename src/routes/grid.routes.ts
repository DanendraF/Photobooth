import { Router } from 'express';
import { GridController } from '../controllers/grid.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get grid statistics
router.get('/stats', GridController.getGridStats);

// Get all grids
router.get('/', GridController.getAllGrids);

// Create new grid (admin only)
router.post('/', authorize('admin'), GridController.createGrid);

// Get grids by layout type
router.get('/layout/:layoutType', GridController.getGridsByLayoutType);

// Get grid by ID
router.get('/:id', GridController.getGridById);

// Update grid (admin only)
router.put('/:id', authorize('admin'), GridController.updateGrid);

// Delete grid (admin only)
router.delete('/:id', authorize('admin'), GridController.deleteGrid);

export default router;
