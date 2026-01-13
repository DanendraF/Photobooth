import { Request, Response } from 'express';
import { PhotoSessionService } from '../services/photoSession.service';

export class PhotoSessionController {
  // Create new photo session
  static async createSession(req: Request, res: Response) {
    try {
      const { tokenId, packageId, boothId, gridId } = req.body;

      if (!packageId || !boothId) {
        return res.status(400).json({
          success: false,
          message: 'Package ID and Booth ID are required'
        });
      }

      const session = await PhotoSessionService.createSession({
        tokenId,
        packageId,
        boothId,
        gridId
      });

      res.status(201).json({
        success: true,
        message: 'Photo session created successfully',
        data: session
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create photo session';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Get all photo sessions
  static async getAllSessions(req: Request, res: Response) {
    try {
      const { status, boothId, tokenId } = req.query;

      const sessions = await PhotoSessionService.getAllSessions({
        status: status as string,
        boothId: boothId as string,
        tokenId: tokenId as string
      });

      res.json({
        success: true,
        data: sessions
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch photo sessions';
      res.status(500).json({
        success: false,
        message
      });
    }
  }

  // Get session by ID
  static async getSessionById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const session = await PhotoSessionService.getSessionById(id);

      res.json({
        success: true,
        data: session
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Photo session not found';
      res.status(404).json({
        success: false,
        message
      });
    }
  }

  // Update session
  static async updateSession(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const session = await PhotoSessionService.updateSession(id, updateData);

      res.json({
        success: true,
        message: 'Photo session updated successfully',
        data: session
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update photo session';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Start session
  static async startSession(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const session = await PhotoSessionService.startSession(id);

      res.json({
        success: true,
        message: 'Photo session started successfully',
        data: session
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to start photo session';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Complete session
  static async completeSession(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const session = await PhotoSessionService.completeSession(id);

      res.json({
        success: true,
        message: 'Photo session completed successfully',
        data: session
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to complete photo session';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Delete session
  static async deleteSession(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const result = await PhotoSessionService.deleteSession(id);

      res.json({
        success: true,
        message: result.message
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete photo session';
      res.status(404).json({
        success: false,
        message
      });
    }
  }

  // Get session statistics
  static async getSessionStats(req: Request, res: Response) {
    try {
      const stats = await PhotoSessionService.getSessionStats();

      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch session statistics';
      res.status(500).json({
        success: false,
        message
      });
    }
  }
}
