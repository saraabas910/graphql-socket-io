import * as fs from 'node:fs';
import { UserRepository } from '../repository/user.repository.js';
import { updateProfileDto } from '../../auth/dto/dto.js';
import type { ICloudProvider } from '../../../pkg/cloud/cloud.interface.js';
import { s3Cloud } from '../../../lib/cloud/init.js';
import { inject, injectable } from 'tsyringe';
import { FriendRequestRepository } from '../repository/friend-request.repository.js';
import { FriendListRepository } from '../repository/friend-list.repository.js';
import { BlockListRepository } from '../repository/block-list.repository.js';
import { TOKENS } from '../../../lib/di/tokens.js';
import type IcacheProvider from '../../../pkg/cache/cache.interface.js';
import { CreateGroupDTO } from '../DTO/user.dto.js';
import { GroupRepository } from '../repository/group.repository.js';
import { IUser } from '../model/user.model.js';
import { MessageRepository } from '../repository/message.repository.js';
import { OnModel } from '../model/message.model.js';

@injectable()
export class UserService {

  
  
constructor(
    @inject(TOKENS.s3Cloud) private s3Cloud:ICloudProvider,
    @inject(TOKENS.UserRepository) private userRepository: UserRepository,
    @inject(TOKENS.FriendRequestRepository) private friendRequestRepository: FriendRequestRepository,
    @inject(TOKENS.FriendListRepository) private friendListRepository: FriendListRepository,
    @inject(TOKENS.BlockListRepository) private blockListRepository:BlockListRepository,
    @inject(TOKENS.cacheProvider) private cacheProvider:IcacheProvider,
    @inject(TOKENS.GroupRepository) private readonly groupRepository:GroupRepository,
    @inject(TOKENS.MessageRepository) private readonly messageRepository :MessageRepository
) {}


    getProfile = async (id: string) => {
    const user = await this.userRepository.findByIdWithoutPassword(id);
        if (!user) {
            throw new Error('User not found');
        }

        return user;
    };
    updateProfile = async (id: string, data: updateProfileDto) => {

        const updatedUser = await this.userRepository.update(
            { _id: id },
            data,
            { new: true }
        );

        if (!updatedUser) {
            throw new Error('User not found');
        }

        return updatedUser;
    };
    searchUsers = async (search: string) => {
    return this.userRepository.searchUsers(search);
};
 uploadProfilePicture = async (
        file: Express.Multer.File,
        userId: string
    ): Promise<void> => {

        file.buffer = fs.readFileSync(file.path);

        const key: string = await this.s3Cloud.uploadfile(
            file,
            `users/${userId}`
        );

        await this.userRepository.update(
            { _id: userId },
            { profilePicturePath: key }
        );

    };


    generateUrl= async (file :Partial<Express.Multer.File>, userId:string)=>{

      return await this.s3Cloud.generatePresignedUrl(file , `users/${userId}`)

    }

async createFriendRequest(userId: string, receiverId: string) {

    const key = `friend:${userId}`;
    //check i aleady friends 
    //check if friend request already sent
    //check blocked
    const isFriend = await this.cacheProvider.sIsMember(key, receiverId);
    if (isFriend=== 1) {
        throw new Error("You are already friends with this user");
    }

   const blocked = await this.blockListRepository.findOne({
        $or:[{ userId: userId, blockedUserId: receiverId },
             { userId: receiverId, blockedUserId: userId }]
      })
      if(blocked){
        throw new Error("You cannot send a friend request to this user");
      }

     const existingFriendRequest = await this.friendRequestRepository.findOne({
        $or: [
          { senderid: userId, receiverid: receiverId },
          { senderid: receiverId, receiverid: userId }
        ]
      });

      if (existingFriendRequest) {
        throw new Error("Friend request already sent");
      }

       await this.friendRequestRepository.create({
        senderid: userId,
        receiverid: receiverId
      });
    }
       async acceptFriendRequest(userId: string, requestId: string) {
        const friendRequest = await this.friendRequestRepository.findOne({
           _id:requestId,
        });

        if (!friendRequest) {
            throw new Error("Friend request not found");
        }

        if (friendRequest.receiverid.toString() !== userId) {
            throw new Error("You are not authorized to accept this friend request");
        }

        await this.friendRequestRepository.delete({ _id: requestId });
         await this.friendListRepository.create({
            userId: userId,
            friendId: friendRequest.senderid
        });
         const key1 = `friend:${userId}`;
         const key2 = `friend:${friendRequest.senderid.toString()}`;
         await this.cacheProvider.sAdd(key2, userId, 0);
        await this.cacheProvider.sAdd(key1, friendRequest.senderid.toString(), 0);


    }
    async rejectFriendRequest(userId: string, requestId: string) {
        const friendRequest = await this.friendRequestRepository.findOne({
            _id: requestId,
        });
        if (!friendRequest) {
            throw new Error("Friend request not found");
        }
        if (friendRequest.receiverid.toString() !== userId) {
            throw new Error("You are not authorized to reject this friend request");
        }
        await this.friendRequestRepository.delete({ _id: requestId });
    }

    async blockUser(userId: string, blockedUserId: string) {
        if (userId === blockedUserId) {
            throw new Error("You cannot block yourself");
        }
        await this.blockListRepository.create({
            userId,
            blockedUserId
        });
        this.friendListRepository.delete({
            $or: [
                { userId: userId, friendId: blockedUserId },
                { userId: blockedUserId, friendId: userId }
            ]
        });
        const key1 = `friend:${userId}`;
        const key2 = `friend:${blockedUserId}`;
        await this.cacheProvider.sRem(key1, blockedUserId);
        await this.cacheProvider.sRem(key2, userId);
    }
    async getAllrequests(userId: string) {
        const requests = await this.friendRequestRepository.findAll({
            receiverid: userId
        });
        return requests;
    }

    async createGroup(userId: string , createGroupDto:CreateGroupDTO){
             createGroupDto.users?.push(userId)

         const group =await this.groupRepository.create({
            name:createGroupDto.name,
            users:createGroupDto.users,
            roomId: crypto.randomUUID()
        })
        return group
    }

    async getGroup(userId:string){
        const myGroups= await this.groupRepository.findAll({users:{$in:[userId]}})
        return myGroups
    }
  async getFriends(userId: string){
       const friends=await this.friendListRepository.findAll({$or:
        [
        {userId :userId},

        {friendId :userId}
    ]},
    {        lean:true,
         populate:[ 
                    {path:"userId",select:"-password"}

                   ,{path:"friendId",select:"-password"}
                  ]
            
    })


              return friends.map((f)=>{
                if((f.userId as IUser)._id.toString() === userId) {
                    const {userId, ...rest}=f;

                    return rest
                };
                      if ((f.friendId as IUser)._id.toString() !== userId){
                        const {friendId, ...rest}=f;

                        return rest
                      }

             })

  }
 async getPrivateMesaage(userId:string , friendId:string){
   const message = await this.messageRepository.findAll({
    $or:[
        {from:userId , to:friendId},
        {from:friendId,to:userId}
    ]
   },{populate:[{path:'from', select:'userName'},{path:'to', select:'userName'}]})
    return message
 }
 async getGroupMesaage(userId:string , groupId:string){
   const message =await this.messageRepository.findAll({
    to:groupId
    }, {populate:[{path:'from'}]})

    return message
 }
  async saveMesaage(userId:string, data:{text:string , to:string, OnModel:OnModel} ){
         return await this.messageRepository.create({
            from: userId,
            to:data.to,
            text:data.text,
            onModel: data.OnModel,
         })
  }
}