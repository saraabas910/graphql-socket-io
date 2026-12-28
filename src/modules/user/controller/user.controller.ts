import type { Request, Response, NextFunction } from 'express';
import {UserService} from '../service/user.service.js';
import {FollowService} from '../service/follow.service.js';
import { inject, injectable } from 'tsyringe';
import {TOKENS} from '../../../lib/di/tokens.js';

@injectable()
export class UserController {

    constructor(@inject(TOKENS.UserService) private userService: UserService,
     @inject(TOKENS.FollowService) private followService: FollowService) {}

    getProfile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user = await this.userService.getProfile(req.user!.id as string);

            res.status(200).json({
                message: 'Profile retrieved successfully',
                user
            });

        } catch (error) {
            next(error);
        }
    };
     updateProfile = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const updatedUser = await this.userService.updateProfile(
                req.user!.id as string,
                req.body
            );

            return res.status(200).json({
                message: 'Profile updated successfully',
                user: updatedUser
            });
        } catch (error) {
            next(error);
        }
    };
    follow = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await this.followService.follow(
            req.user!.id as string,
            req.params.id as string
        );

        return res.status(200).json({
            message: 'Followed successfully',
            result
        });
    } catch (error) {
        next(error);
    }
};

unfollow = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await this.followService.unfollow(
            req.user!.id as string,
            req.params.id as string
        );

        return res.status(200).json({
            message: 'Unfollowed successfully',
            result
        });
    } catch (error) {
        next(error);
    }
};
searchUsers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const users = await this.userService.searchUsers(
            req.query.search as string
        );

        return res.status(200).json({
            message: 'Users retrieved successfully',
            users
        });
    } catch (error) {
        next(error);
    }
};


    uploadProfilePicture = async (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            if (!req.file) {
                throw new Error('Profile picture is required');
            }

            await this.userService.uploadProfilePicture(
                req.file,
                req.user!.id as string
            );

            return res.status(200).json({
                message: 'Profile picture uploaded successfully'
            });

        } catch (error) {
            next(error);
        }
    };
    getUrl = async(req: Request,
        res: Response,
        next: NextFunction)=>{

        try {

       const { mimetype, originalname } = req.body
       const userId = req.user?.id; 
       const url = await this.userService.generateUrl({ mimetype, originalname }, userId)
         res.json({message:"succeess",url})

        }catch(error){
            next(error)

        }

    }
    createFriendRequest = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const userId = req.user?.sub as string;
            const receiverId = req.body as string;
        
            const friendRequest = await this.userService.createFriendRequest(userId, receiverId);
        
            return res.status(201).json({
                message: 'Friend request sent successfully',
                friendRequest
            });
        } catch (error) {
            next(error);
        }
    };

    acceptFriendRequest = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const userId = req.user?.sub as string;
            const requestId = req.params.requestId;
            await this.userService.acceptFriendRequest(userId, requestId as string);
            return res.status(200).json({
                message: 'Friend request accepted successfully'
            });
        } catch (error) {
            next(error);
        }
    }

    rejectFriendRequest = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const userId = req.user?.sub as string;
            const requestId = req.params.requestId;
            await this.userService.rejectFriendRequest(userId, requestId as string);
            return res.status(200).json({
                message: 'Friend request rejected successfully'
            });
        } catch (error) {
            next(error);
        }
    }
  blockUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.sub as string;
        const blockedUserId = req.body as string;
        await this.userService.blockUser(userId, blockedUserId);
        return res.status(200).json({
            message: 'User blocked successfully'
        });
    } catch (error) {
        next(error);
    }   
    

}

 getAllrequests = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.sub as string;
        const friendRequests = await this.userService.getAllrequests(userId);
        return res.status(200).json({
            message: 'Friend requests retrieved successfully',
            friendRequests
        });
    } catch (error) {
        next(error);
    }
} 
  createGroup= async(req: Request, res: Response, next: NextFunction)=>{

try{
    const userId = req.user?.id
   const data= this.userService.createGroup(userId,req.body)
   res.status(200).json({message:'group created successfully',uccess:'true' ,data:data})

}catch(error){
    next(error)

}
  }
   getMyGroup = async(req: Request, res: Response, next: NextFunction)=>{

try{
    const userId = req.user?.id
   const group= this.userService.getGroup(userId)
   res.status(200).json({message:'ok',uccess:'true' ,data:{group}})

}catch(error){
    next(error)

}
  }
   getFriends = async(req: Request, res: Response, next: NextFunction)=>{

try{
    const userId = req.user?.id
   const friends= this.userService.getFriends(userId)
   res.status(200).json({message:'ok',uccess:'true' ,data:{friends:friends}})

}catch(error){
    next(error)

}
  }
   getPrivteMessages = async(req: Request, res: Response, next: NextFunction)=>{

try{
    const userId = req.user?.id
    const friendId = req.params.friendId
   const messages= this.userService.getPrivateMesaage(userId,friendId as string)
   res.status(200).json({message:'ok',success:'true' ,data:{messages:messages}})

}catch(error){
    next(error)

}
  }
   getGroupMessages = async(req: Request, res: Response, next: NextFunction)=>{

try{
    const userId = req.user?.id
    const GroupId = req.params.groupId
   const messages= this.userService.getGroupMesaage(userId,GroupId as string)
   res.status(200).json({message:'ok',success:'true' ,data:{messages:messages}})

}catch(error){
    next(error)

}
  }
    
} 