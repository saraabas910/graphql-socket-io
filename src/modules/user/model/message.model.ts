import { Types,Schema, model } from "mongoose";


export enum OnModel{
    User='User',
    Group='Group'
}
export interface IMessage {
    text:string;
    from:string|Types.ObjectId;
    to:string|Types.ObjectId;
    onModel:OnModel
    createdAt:Date;
}

const schema = new Schema<IMessage>({
   text: { type: String , requierd: true},
  from: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    to: {
        type: Schema.Types.ObjectId,
        refPath: 'onModel',
        required: true
    },
   onModel: {type: String ,required: true , enum: OnModel}
},{
  timestamps: true
})

export const Message = model<IMessage>("Message", schema)