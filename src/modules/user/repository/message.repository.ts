import { injectable } from "tsyringe";
import  {AbstractRepository}  from "../../../lib/database/abstract.repository.js";
import { Message, IMessage } from "../model/message.model.js";


@injectable()
export class MessageRepository extends AbstractRepository<IMessage>{
    constructor(){
        super(Message)
    }
}