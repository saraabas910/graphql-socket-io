import { injectable } from "tsyringe";
import { AbstractRepository } from "../../../lib/database/abstract.repository.js";
import { Group, IGroup } from "../model/group.model.js";


@injectable()
export class GroupRepository extends AbstractRepository<IGroup>{
    constructor(){
        super(Group)
    }
}