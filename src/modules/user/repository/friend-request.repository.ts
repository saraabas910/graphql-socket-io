import { AbstractRepository } from "../../../lib/database/abstract.repository.js";
import { FriendRequest, IfriendRequest } from "../model/request.model.js";
import { injectable } from "tsyringe";

@injectable()
export class FriendRequestRepository extends AbstractRepository<IfriendRequest> { 

    constructor() {
        super(FriendRequest);
    }
}