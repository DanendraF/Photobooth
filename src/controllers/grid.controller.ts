import { Request, Response } from 'express';
import { GridService } from '../services/grid.service';

export class GridController {
  // Create new grid
  static async createGrid(req: Request, res: Response) {
    try {
      const { name, layoutType, templateUrl } = req.body;

      if (!name || !layoutType) {
        return res.status(400).json({
          success: false,
          message: 'Name and layout type are required'
        });
      }

      const grid = await GridService.createGrid({
        name,
        layoutType,
        templateUrl
      });

      res.status(201).json({
        success: true,
        message: 'Grid created successfully',
        data: grid
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create grid';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Get all grids
  static async getAllGrids(req: Request, res: Response) {
    try {
      const grids = await GridService.getAllGrids();

      res.json({
        success: true,
        data: grids
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch grids';
      res.status(500).json({
        success: false,
        message
      });
    }
  }

  // Get grid by ID
  static async getGridById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const grid = await GridService.getGridById(id);

      res.json({
        success: true,
        data: grid
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Grid not found';
      res.status(404).json({
        success: false,
        message
      });
    }
  }

  // Get grids by layout type
  static async getGridsByLayoutType(req: Request, res: Response) {
    try {
      const { layoutType } = req.params;
      const grids = await GridService.getGridsByLayoutType(layoutType);

      res.json({
        success: true,
        data: grids
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch grids';
      res.status(500).json({
        success: false,
        message
      });
    }
  }

  // Update grid
  static async updateGrid(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const grid = await GridService.updateGrid(id, updateData);

      res.json({
        success: true,
        message: 'Grid updated successfully',
        data: grid
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update grid';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Delete grid
  static async deleteGrid(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const result = await GridService.deleteGrid(id);

      res.json({
        success: true,
        message: result.message
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete grid';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Get grid statistics
  static async getGridStats(req: Request, res: Response) {
    try {
      const stats = await GridService.getGridStats();

      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch grid statistics';
      res.status(500).json({
        success: false,
        message
      });
    }
  }
}
