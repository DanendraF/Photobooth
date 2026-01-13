import { Request, Response } from "express";
import { BoothService } from "../services/booth.service";

export const BoothController = {
  async getAll(req: Request, res: Response) {
    res.json(await BoothService.getAll());
  },

  async getById(req: Request, res: Response) {
    const data = await BoothService.getById(req.params.id);
    if (!data) return res.status(404).json({ message: "Booth not found" });
    res.json(data);
  },

  async create(req: Request, res: Response) {
    const data = await BoothService.create(req.body);
    res.status(201).json(data);
  },

  async update(req: Request, res: Response) {
    const data = await BoothService.update(req.params.id, req.body);
    res.json(data);
  },

  async updateStatus(req: Request, res: Response) {
    const data = await BoothService.updateStatus(
      req.params.id,
      req.body.status
    );
    res.json(data);
  },
};
