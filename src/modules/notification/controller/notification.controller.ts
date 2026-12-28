import { injectable, inject } from 'tsyringe';
import type { Request, Response, NextFunction } from 'express';
import { TOKENS } from '../../../lib/di/tokens.js';
import { NotificationService } from '../service/notification.service.js';

@injectable()
export class NotificationController {
    constructor(
        @inject(TOKENS.NotificationService)
        private readonly notificationService: NotificationService
    ) {}

    async getNotifications(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = req.user?.id as string;

            const notifications = await this.notificationService.getUserNotifications(userId);
            const unreadCount = await this.notificationService.countUnreadNotifications(userId);

            return res.status(200).json({
                notifications,
                unreadCount
            });
        } catch (error) {
            next(error);
        }
    }
}