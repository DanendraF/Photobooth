import { Router } from "express";
import { TransactionController } from "../controllers/transaction.controller";

const router = Router();

router.post("/", TransactionController.create);
router.get("/", TransactionController.getAll);
router.get("/:id", TransactionController.getById);

export default router;
