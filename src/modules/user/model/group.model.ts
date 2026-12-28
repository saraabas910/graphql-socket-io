import { Types,Schema,model } from "mongoose";



export interface IGroup {
    name:string;
    roomId:string;
    users:(string|Types.ObjectId)[];
    createdAt?:Date;
    updatedAt?:Date;
}

const schema = new Schema <IGroup>(
    {
     name: { type: String, required: true},
     roomId: { type: String, required: true},
     users : [{type: Types.ObjectId, ref: 'User'}]

},

{
    timestamps: true
})

export const Group = model<IGroup>("Group", schema)