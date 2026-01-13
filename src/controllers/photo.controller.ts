import { Request, Response } from 'express';
import { PhotoService } from '../services/photo.service';

export class PhotoController {
  // Create new photo
  static async createPhoto(req: Request, res: Response) {
    try {
      const { sessionId, photoUrl, orderIndex } = req.body;

      if (!sessionId || !photoUrl || orderIndex === undefined) {
        return res.status(400).json({
          success: false,
          message: 'Session ID, photo URL, and order index are required'
        });
      }

      const photo = await PhotoService.createPhoto({
        sessionId,
        photoUrl,
        orderIndex
      });

      res.status(201).json({
        success: true,
        message: 'Photo created successfully',
        data: photo
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create photo';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Bulk create photos
  static async createBulkPhotos(req: Request, res: Response) {
    try {
      const { sessionId, photos } = req.body;

      if (!sessionId || !photos || !Array.isArray(photos)) {
        return res.status(400).json({
          success: false,
          message: 'Session ID and photos array are required'
        });
      }

      const result = await PhotoService.createBulkPhotos(sessionId, photos);

      res.status(201).json({
        success: true,
        message: 'Photos created successfully',
        data: result
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create photos';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Get all photos
  static async getAllPhotos(req: Request, res: Response) {
    try {
      const { sessionId } = req.query;

      const photos = await PhotoService.getAllPhotos({
        sessionId: sessionId as string
      });

      res.json({
        success: true,
        data: photos
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch photos';
      res.status(500).json({
        success: false,
        message
      });
    }
  }

  // Get photos by session
  static async getPhotosBySession(req: Request, res: Response) {
    try {
      const { sessionId } = req.params;
      const photos = await PhotoService.getPhotosBySession(sessionId);

      res.json({
        success: true,
        data: photos
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch photos';
      res.status(404).json({
        success: false,
        message
      });
    }
  }

  // Get photo by ID
  static async getPhotoById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const photo = await PhotoService.getPhotoById(id);

      res.json({
        success: true,
        data: photo
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Photo not found';
      res.status(404).json({
        success: false,
        message
      });
    }
  }

  // Update photo
  static async updatePhoto(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const photo = await PhotoService.updatePhoto(id, updateData);

      res.json({
        success: true,
        message: 'Photo updated successfully',
        data: photo
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update photo';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Delete photo
  static async deletePhoto(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const result = await PhotoService.deletePhoto(id);

      res.json({
        success: true,
        message: result.message
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete photo';
      res.status(404).json({
        success: false,
        message
      });
    }
  }

  // Delete photos by session
  static async deletePhotosBySession(req: Request, res: Response) {
    try {
      const { sessionId } = req.params;
      const result = await PhotoService.deletePhotosBySession(sessionId);

      res.json({
        success: true,
        message: result.message,
        data: { count: result.count }
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete photos';
      res.status(404).json({
        success: false,
        message
      });
    }
  }

  // Get photo count
  static async getPhotoCount(req: Request, res: Response) {
    try {
      const { sessionId } = req.params;
      const count = await PhotoService.getPhotoCount(sessionId);

      res.json({
        success: true,
        data: { count }
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to get photo count';
      res.status(500).json({
        success: false,
        message
      });
    }
  }
}
