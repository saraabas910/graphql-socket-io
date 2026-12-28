import { injectable } from 'tsyringe';
import { AbstractRepository } from '../../../lib/database/abstract.repository.js';
import type { INotification } from '../model/model.js';
import { Notification } from '../model/model.js';

@injectable()
export class NotificationRepository extends AbstractRepository<INotification> {

    constructor() {
        super(Notification);
    }
async getUserNotifications(userId: string) {
    return this.findAll({
        recipient_id: userId
    });
}



async countUnreadNotifications(userId: string) {
    return Notification.countDocuments({
        recipient_id: userId,
        is_seen: false
    });
}
}