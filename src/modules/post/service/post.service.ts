import type { CreatePostDto } from '../dto/dto.js';
import { injectable } from 'tsyringe';
import {TOKENS} from '../../../lib/di/tokens.js';
import { inject } from 'tsyringe';
import { PostRepository } from '../repository/post.repository.js';
import { types } from 'node:util';
import { Types } from 'mongoose';
import {UserRepository} from "../../user/repository/user.repository.js"
import { IUser } from '../../user/model/user.model.js';

@injectable()
export class PostService {

     constructor( @inject(TOKENS.PostRepository) private readonly postRepository: PostRepository,
    @inject(TOKENS.UserRepository) private readonly userRepository:UserRepository) {

     }
createPost = async (data: CreatePostDto) => {
    const post= await this.postRepository.create(data);

    const user=  await this.userRepository.findOne({_id:data.userId})
    post.user =user as IUser;
    return post
};
  getAllPosts = async (userId: string) => {
    return this.postRepository.findPostsByUser(userId);
};
getSinglePost = async (postId: string) => {
    const post = await this.postRepository.findPostById(postId);

    if (!post) {
        throw new Error('Post not found');
    }

    return post;
};
updatePost = async (postId: string, userId: string, content: string) => {
    const post = await this.postRepository.findPostById(postId);

    if (!post) {
        throw new Error('Post not found');
    }

    if (post.userId.toString() !== userId) {
        throw new Error('You are not allowed to update this post');
    }

    return this.postRepository.update(
        { _id: postId, userId },
        { content }
    );
};
deletePost = async (postId: string, userId: string) => {
    const post = await this.postRepository.findPostById(postId);

    if (!post) {
        throw new Error('Post not found');
    }

    if (post.userId.toString() !== userId) {
        throw new Error('You are not allowed to delete this post');
    }

    return this.postRepository.delete({
        _id: postId,
        userId
    });
};
}



