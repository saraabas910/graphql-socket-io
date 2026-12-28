import {AbstractRepository} from "../../../lib/database/abstract.repository.js";
import type { IUser } from "../../user/model/user.model.js";
import { User } from "../../user/model/user.model.js";
import { injectable } from "tsyringe";

@injectable()
export class AuthRepository extends AbstractRepository<IUser> {

    constructor(){
          super(User);
    }
  


}

export default new AuthRepository();

