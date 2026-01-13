import { Request, Response } from 'express';
import { FinalPhotoService } from '../services/finalPhoto.service';

export class FinalPhotoController {
  // Create final photo
  static async createFinalPhoto(req: Request, res: Response) {
    try {
      const { sessionId, finalUrl, width, height, size } = req.body;

      if (!sessionId || !finalUrl || !width || !height || !size) {
        return res.status(400).json({
          success: false,
          message: 'Session ID, final URL, width, height, and size are required'
        });
      }

      const finalPhoto = await FinalPhotoService.createFinalPhoto({
        sessionId,
        finalUrl,
        width,
        height,
        size
      });

      res.status(201).json({
        success: true,
        message: 'Final photo created successfully',
        data: finalPhoto
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create final photo';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Get all final photos
  static async getAllFinalPhotos(req: Request, res: Response) {
    try {
      const { sessionId } = req.query;

      const finalPhotos = await FinalPhotoService.getAllFinalPhotos({
        sessionId: sessionId as string
      });

      res.json({
        success: true,
        data: finalPhotos
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch final photos';
      res.status(500).json({
        success: false,
        message
      });
    }
  }

  // Get final photo by ID
  static async getFinalPhotoById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const finalPhoto = await FinalPhotoService.getFinalPhotoById(id);

      res.json({
        success: true,
        data: finalPhoto
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Final photo not found';
      res.status(404).json({
        success: false,
        message
      });
    }
  }

  // Get final photo by session
  static async getFinalPhotoBySession(req: Request, res: Response) {
    try {
      const { sessionId } = req.params;
      const finalPhoto = await FinalPhotoService.getFinalPhotoBySession(sessionId);

      res.json({
        success: true,
        data: finalPhoto
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Final photo not found';
      res.status(404).json({
        success: false,
        message
      });
    }
  }

  // Update final photo
  static async updateFinalPhoto(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const finalPhoto = await FinalPhotoService.updateFinalPhoto(id, updateData);

      res.json({
        success: true,
        message: 'Final photo updated successfully',
        data: finalPhoto
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update final photo';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Delete final photo
  static async deleteFinalPhoto(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const result = await FinalPhotoService.deleteFinalPhoto(id);

      res.json({
        success: true,
        message: result.message
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete final photo';
      res.status(404).json({
        success: false,
        message
      });
    }
  }

  // Get final photo statistics
  static async getFinalPhotoStats(req: Request, res: Response) {
    try {
      const stats = await FinalPhotoService.getFinalPhotoStats();

      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch final photo statistics';
      res.status(500).json({
        success: false,
        message
      });
    }
  }
}
