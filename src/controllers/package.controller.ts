import { Request, Response } from "express";
import { PackageService } from "../services/package.service";

export const PackageController = {
  async getAll(req: Request, res: Response) {
    const data = await PackageService.getAll();
    res.json(data);
  },

  async getById(req: Request, res: Response) {
    const data = await PackageService.getById(req.params.id);
    if (!data) return res.status(404).json({ message: "Package not found" });
    res.json(data);
  },

  async create(req: Request, res: Response) {
    const data = await PackageService.create(req.body);
    res.status(201).json(data);
  },

  async update(req: Request, res: Response) {
    const data = await PackageService.update(req.params.id, req.body);
    res.json(data);
  },

  async delete(req: Request, res: Response) {
    await PackageService.softDelete(req.params.id);
    res.json({ message: "Package deactivated" });
  },
};
