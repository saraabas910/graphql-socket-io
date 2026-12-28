import {Schema,  Types, model} from 'mongoose';

export interface IfriendRequest {
    senderid: string|Types.ObjectId;
    receiverid: string|Types.ObjectId;
    createdAt: Date;
}

const schema  =new Schema<IfriendRequest>(
  { senderid:{  type: String,ref: 'User' },
    receiverid:{type: String,   ref: 'User' },
},
   { 
    timestamps:{
    createdAt: true,
   }
}
);

export const FriendRequest = model<IfriendRequest>('FriendRequest', schema);
