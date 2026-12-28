import "reflect-metadata";
import express from 'express';
import './lib/database/connection.js';
import userRoutes from '../src/modules/user/route.js';
import authRoutes from './modules/auth/route.js';
import cookieParser from 'cookie-parser';
import postRouter from './modules/post/route.js';
import commentRouter from './modules/comment/route.js';
import { createHandler } from 'graphql-http/lib/use/express'; // new 
import { GraphQLBoolean, GraphQLInt, GraphQLObjectType, GraphQLSchema, GraphQLString } from "graphql";
import { resolve } from "path/win32";
import { handler } from "./graphql.js";
import { Server } from "socket.io";
import { createServer } from 'http';
import { Socket } from "net";
import { initSocket } from "./lib/sokcet-io/socket.js";
import NotificationRouter from './modules/notification/route.js';

const app = express();
const port = 3000;

export const server = createServer(app);

 initSocket(server)
app.use(express.json());
app.use(cookieParser());


app.use('/users', userRoutes);
app.use('/auth', authRoutes);
app.use('/posts', postRouter);
app.use('/comments', commentRouter);
app.use('/graphql', handler); // new
app.use('/notifications', NotificationRouter);
server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});