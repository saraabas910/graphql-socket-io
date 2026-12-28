import container from "../../../lib/di/container.js"
import { UserRepository } from "../repository/user.repository.js";
import {TOKENS} from "../../../lib/di/tokens.js";


const userRepository = container.resolve<UserRepository>(TOKENS.UserRepository);
export const userResolver = function (parent:any , args:{id: string}) {
  const user= userRepository.findOne({_id: args.id});
  if (!user) {
    throw new Error("User not found");
  }
  return user;
}