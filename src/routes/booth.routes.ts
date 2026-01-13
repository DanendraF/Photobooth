import { Router } from "express";
import { BoothController } from "../controllers/booth.controller";

const router = Router();

router.get("/", BoothController.getAll);
router.get("/:id", BoothController.getById);
router.post("/", BoothController.create);
router.put("/:id", BoothController.update);
router.patch("/:id/status", BoothController.updateStatus);

export default router;
