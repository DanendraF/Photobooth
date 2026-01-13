import { Router } from 'express';
// Priority 1
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import packageRoutes from './package.routes';
import boothRoutes from './booth.routes';
import discountRoutes from './discount.routes';
import tokenRoutes from './token.routes';
import transactionRoutes from './transcation.routes';

// Priority 2
import photoSessionRoutes from './photoSession.routes';
import photoRoutes from './photo.routes';
import gridRoutes from './grid.routes';
import finalPhotoRoutes from './finalPhoto.routes';

const router = Router();

// Priority 1 Routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/packages', packageRoutes);
router.use('/booths', boothRoutes);
router.use('/discounts', discountRoutes);
router.use('/tokens', tokenRoutes);
router.use('/transactions', transactionRoutes);

// Priority 2 Routes
router.use('/photo-sessions', photoSessionRoutes);
router.use('/photos', photoRoutes);
router.use('/grids', gridRoutes);
router.use('/final-photos', finalPhotoRoutes);

// TODO: Implement Priority 3 routes
// import stickerRoutes from './sticker.routes';
// import activityLogRoutes from './activityLog.routes';
// import printRequestRoutes from './printRequest.routes';
// import whatsappLogRoutes from './whatsappLog.routes';
// router.use('/stickers', stickerRoutes);
// router.use('/activity-logs', activityLogRoutes);
// router.use('/print-requests', printRequestRoutes);
// router.use('/whatsapp-logs', whatsappLogRoutes);

export default router;

