import { Server } from 'socket.io';
import type { Server as HttpServer } from 'http';
import { socketAuth } from './socket.auth.js';
import { registerChat } from '../../modules/user/socket.io/socket.js';

export function initSocket(server: HttpServer) {
    const io = new Server(server, {
        cors: {
            origin: '*'
        }
    });
       io.use(socketAuth)
    io.on('connection', (socket) => {
        //hcreate room 
         socket.join(`user:${socket.data.user.sub}`)
           registerChat(socket , io)
        socket.on('disconnect', () => {
            console.log('user disconnected');
        });
    });

    return io;
}