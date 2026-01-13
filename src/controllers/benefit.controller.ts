import { Request, Response } from "express";
import { BenefitService } from "../services/benefit.service";

export const BenefitController = {
  async create(req: Request, res: Response) {
    const { label } = req.body;
    const data = await BenefitService.create(req.params.packageId, label);
    res.status(201).json(data);
  },

  async delete(req: Request, res: Response) {
    await BenefitService.delete(req.params.id);
    res.json({ message: "Benefit deleted" });
  },
};
