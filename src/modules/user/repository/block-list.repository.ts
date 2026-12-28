import { AbstractRepository } from "../../../lib/database/abstract.repository.js";
import { Blocklist, Iblocklist } from "../model/block.model.js";
import { injectable } from "tsyringe";


@injectable()
export class BlockListRepository extends AbstractRepository<Iblocklist> { 
    constructor() {
        super(Blocklist);
    }
}