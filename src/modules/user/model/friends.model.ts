import { Schema, model, Types } from 'mongoose';
import { IUser } from './user.model.js';


export interface IFriend {
    userId: string|Types.ObjectId |IUser;
    friendId: string|Types.ObjectId |IUser;
    createdAt: Date;
}


const schema  =new Schema<IFriend>(
  { userId:{  type: String,ref: 'User' },
    friendId:{type: String,   ref: 'User' },
},
   { 
    timestamps:{
    createdAt: true,
   }
}
);

export const Friend = model<IFriend>('Friend', schema);
