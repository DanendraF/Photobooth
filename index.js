"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_routes_1 = __importDefault(require("./src/routes/auth.routes"));
const user_routes_1 = __importDefault(require("./src/routes/user.routes"));
const package_routes_1 = __importDefault(require("./src/routes/package.routes"));
const booth_routes_1 = __importDefault(require("./src/routes/booth.routes"));
const discount_routes_1 = __importDefault(require("./src/routes/discount.routes"));
const token_routes_1 = __importDefault(require("./src/routes/token.routes"));
const transcation_routes_1 = __importDefault(require("./src/routes/transcation.routes"));
const router = (0, express_1.Router)();
// Mount routes
router.use('/auth', auth_routes_1.default);
router.use('/users', user_routes_1.default);
router.use('/packages', package_routes_1.default);
router.use('/booths', booth_routes_1.default);
router.use('/discounts', discount_routes_1.default);
router.use('/tokens', token_routes_1.default);
router.use('/transactions', transcation_routes_1.default);
// TODO: Implement these routes
// import photoSessionRoutes from './photoSession.routes';
// import gridRoutes from './grid.routes';
// import stickerRoutes from './sticker.routes';
// import activityLogRoutes from './activityLog.routes';
// router.use('/photo-sessions', photoSessionRoutes);
// router.use('/grids', gridRoutes);
// router.use('/stickers', stickerRoutes);
// router.use('/activity-logs', activityLogRoutes);
exports.default = router;
//# sourceMappingURL=index.js.map