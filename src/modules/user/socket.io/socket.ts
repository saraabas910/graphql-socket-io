import { Server, Socket } from "socket.io";
import container from "../../../lib/di/container.js";
import { TOKENS } from "../../../lib/di/tokens.js";
import { UserService } from "../service/user.service.js";
import { OnModel } from "../model/message.model.js";
import { createSocket } from "node:dgram";


export interface PrivateMessage{
    text: string;
    to: string;
}
export interface GroupMessage{
    text: string;
    groupId: string;
}

const userService = container.resolve<UserService>(TOKENS.UserService)


export async function registerChat(socket: Socket, io: Server) {

    const me = { id: socket.data.user.sub };


     const groups = await userService.getGroup(me.id)
   groups.forEach((group)=>{socket.join(`group;${group._id}`)})


    socket.on("private:send", async (data: PrivateMessage) => {

        const msg = await userService.saveMesaage(me.id,{text:data.text, to:data.to, OnModel:OnModel.User})
        io.to(`user:${data.to}`)
        .to(`user:${me.id}`)
        .emit("private:message",msg);
    });
    socket.on("group:send", async (data: GroupMessage) => {

        const msg = await userService.saveMesaage(me.id,{text:data.text, to:data.groupId, OnModel:OnModel.Group})
        io.to(`group:${data.groupId}`).to(`user:${me.id}`).emit("group:message",msg);
    });

    socket.on('typing',(data:{to?:string , groupId?:string})=>{
        if (data.to)io.to(`user:${data.to}`).emit('typing',{from:{_id:me.id}})
        if (data.groupId)io.to(`group:${data.groupId}`).emit('typing',{from:{_id:me.id},goupId:data.groupId})
    })


}