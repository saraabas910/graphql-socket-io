import { injectable, inject } from 'tsyringe';
import { NotificationRepository } from '../repository/notification.repository.js';
import { Notification } from '../model/model.js';
@injectable()
export class NotificationService {
    constructor(
        @inject(NotificationRepository)
        private readonly notificationRepository: NotificationRepository
    ) {}

    async getUserNotifications(userId: string) {
        return this.notificationRepository.getUserNotifications(userId);
    }

    async countUnreadNotifications(userId: string) {
        return this.notificationRepository.countUnreadNotifications(userId);
    }

    async markAsSeen(notificationId: string, userId: string) {
    return this.notificationRepository.update(
        { _id: notificationId, recipient_id: userId },
        { is_seen: true }
    );
}

async markAllAsSeen(userId: string) {
    return Notification.updateMany(
        { recipient_id: userId, is_seen: false },
        { is_seen: true }
    );
}



async deleteNotification(notificationId: string, userId: string) {
    return this.notificationRepository.delete({
        _id: notificationId,
        recipient_id: userId
    });
}
}