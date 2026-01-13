import { Router } from "express";
import { PackageController } from "../controllers/package.controller";
import { BenefitController } from "../controllers/benefit.controller";

const router = Router();

router.get("/", PackageController.getAll);
router.get("/:id", PackageController.getById);
router.post("/", PackageController.create);
router.put("/:id", PackageController.update);
router.delete("/:id", PackageController.delete);

// benefit
router.post("/:packageId/benefits", BenefitController.create);
router.delete("/benefits/:id", BenefitController.delete);

export default router;
