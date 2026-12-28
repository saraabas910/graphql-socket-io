import { Router } from 'express';
import { container } from 'tsyringe';
import { TOKENS } from '../../lib/di/tokens.js';
import { NotificationController } from './controller/notification.controller.js';
import { guard } from '../../lib/auth/guard.js';

const notificationRouter = Router();

const notificationController = container.resolve<NotificationController>(
    TOKENS.NotificationController
);

notificationRouter.get('/', guard, notificationController.getNotifications);

export default notificationRouter;