import { Request, Response } from "express";
import { TransactionService } from "../services/transaction.service";

export const TransactionController = {
  async create(req: Request, res: Response) {
    try {
      const data = await TransactionService.create(req.body);
      res.status(201).json(data);
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  },

  async getAll(req: Request, res: Response) {
    res.json(await TransactionService.getAll());
  },

  async getById(req: Request, res: Response) {
    const data = await TransactionService.getById(req.params.id);
    if (!data) return res.status(404).json({ message: "Not found" });
    res.json(data);
  },
};
