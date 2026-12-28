import { container } from 'tsyringe';
import { PostService } from '../service/post.service.js';
import { TOKENS } from '../../../lib/di/tokens.js';
import { CreatePostDto } from '../dto/dto.js';

import { env } from "../../../lib/config/env.js";
import jwt, { JwtPayload } from "jsonwebtoken";
import { Types } from 'mongoose';
// args>>{body,params,query}
const postService = container.resolve<PostService>(TOKENS.PostService);
export const graphQlAuthGuard = (context:any)=>{
  const authorization = context.headers.authorization;
        if (!authorization) {
            throw new Error('Authorization header is required');
        }
        const token = authorization.split(' ')[1];

        const payload = jwt.verify(token, env.jwt.secret) as JwtPayload;
        return payload

}
export async function addPostResolver(
    _parent: any,
    args: CreatePostDto,
    context: any
) {
    try {
         const payload = graphQlAuthGuard(context)
        const post = await postService.createPost({
            ...args,
             userId: new Types.ObjectId(payload.sub as string)
        });
        return {
            message: "post created successfully",
            success: true,
            data: post
        };

    } catch (error) {
        throw error;
    }
}