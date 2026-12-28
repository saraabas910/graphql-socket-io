import { Schema, model, Types } from 'mongoose';
export interface Iblocklist {
    userId: string|Types.ObjectId;
    blockedUserId: string|Types.ObjectId;
    createdAt: Date;
}

const schema  =new Schema<Iblocklist>(
  { userId:{  type: String,ref: 'User' },
    blockedUserId:{type: String,   ref: 'User' },
},
   { 
    timestamps:{
    createdAt: true,
   }
}
);

export const Blocklist = model<Iblocklist>('Blocklist', schema);
