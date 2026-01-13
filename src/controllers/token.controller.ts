import { Request, Response } from 'express';
import { TokenService } from '../services/token.service';

export class TokenController {
  // Create new token
  static async createToken(req: Request, res: Response) {
    try {
      const { customerName, customerWhatsapp, packageId, boothId } = req.body;

      // Validation
      if (!customerName || !customerWhatsapp || !packageId || !boothId) {
        return res.status(400).json({
          success: false,
          message: 'Customer name, whatsapp, package ID, and booth ID are required'
        });
      }

      const token = await TokenService.createToken({
        customerName,
        customerWhatsapp,
        packageId,
        boothId
      });

      res.status(201).json({
        success: true,
        message: 'Token created successfully',
        data: token
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create token';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Get all tokens
  static async getAllTokens(req: Request, res: Response) {
    try {
      const { status, boothId, packageId } = req.query;

      const tokens = await TokenService.getAllTokens({
        status: status as string,
        boothId: boothId as string,
        packageId: packageId as string
      });

      res.json({
        success: true,
        data: tokens
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch tokens';
      res.status(500).json({
        success: false,
        message
      });
    }
  }

  // Get token by ID
  static async getTokenById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const token = await TokenService.getTokenById(id);

      res.json({
        success: true,
        data: token
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Token not found';
      res.status(404).json({
        success: false,
        message
      });
    }
  }

  // Get token by code
  static async getTokenByCode(req: Request, res: Response) {
    try {
      const { code } = req.params;
      const token = await TokenService.getTokenByCode(code);

      res.json({
        success: true,
        data: token
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Token not found';
      res.status(404).json({
        success: false,
        message
      });
    }
  }

  // Validate token
  static async validateToken(req: Request, res: Response) {
    try {
      const { code } = req.params;
      const result = await TokenService.validateToken(code);

      res.json({
        success: true,
        message: 'Token is valid',
        data: result
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Token validation failed';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Use token
  static async useToken(req: Request, res: Response) {
    try {
      const { code } = req.params;
      const token = await TokenService.useToken(code);

      res.json({
        success: true,
        message: 'Token used successfully',
        data: token
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to use token';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Update token status
  static async updateTokenStatus(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!status) {
        return res.status(400).json({
          success: false,
          message: 'Status is required'
        });
      }

      const token = await TokenService.updateTokenStatus(id, status);

      res.json({
        success: true,
        message: 'Token status updated successfully',
        data: token
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update token status';
      res.status(400).json({
        success: false,
        message
      });
    }
  }

  // Delete token
  static async deleteToken(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const result = await TokenService.deleteToken(id);

      res.json({
        success: true,
        message: result.message
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to delete token';
      res.status(404).json({
        success: false,
        message
      });
    }
  }

  // Get token statistics
  static async getTokenStats(req: Request, res: Response) {
    try {
      const stats = await TokenService.getTokenStats();

      res.json({
        success: true,
        data: stats
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to fetch token statistics';
      res.status(500).json({
        success: false,
        message
      });
    }
  }
}
