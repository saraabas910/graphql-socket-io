import { env } from '../config/env.js';
import jwt from 'jsonwebtoken';

import { ExtendedError, Socket } from 'socket.io';
export const socketAuth=(socket:Socket ,next:(err?:ExtendedError|undefined)=>void)=>{
try{
  const token = socket.handshake.auth.Token
  if (!token) return next(new Error('unauthorized'))
    const payload = jwt.verify(token, env.jwt.secret)
socket.data.user= payload
next()
}catch(error){
    next(new Error ('unauthorized'))

}

}