import { AbstractRepository } from "../../../lib/database/abstract.repository.js";
import { Friend, IFriend } from "../model/friends.model.js";
import { injectable } from "tsyringe";


@injectable()
export class FriendListRepository extends AbstractRepository<IFriend> { 

    constructor() {
        super(Friend);
    }
}