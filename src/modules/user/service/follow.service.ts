
import { inject, injectable } from 'tsyringe';
import { FollowRepository } from '../repository/follow.repository.js';
import { UserRepository } from '../repository/user.repository.js';
import { TOKENS } from '../../../lib/di/tokens.js';

@injectable()
export class FollowService {

    constructor(@inject(TOKENS.FollowRepository) private followRepository: FollowRepository,
                @inject(TOKENS.UserRepository) private userRepository: UserRepository) {}

    async follow(followerId: string, followingId: string) {

        if (followerId === followingId) {
            throw new Error("You cannot follow yourself");
        }

        const user = await this.userRepository.findById(followingId);

        if (!user) {
            throw new Error("User not found");
        }

        const isFollowing = await this.followRepository.findOne(
            followerId,
            followingId
        );

        if (isFollowing) {
            throw new Error("You already follow this user");
        }

        return this.followRepository.create(followerId, followingId);
    }

    async unfollow(followerId: string, followingId: string) {

        const follow = await this.followRepository.delete(
            followerId,
            followingId
        );

        if (!follow) {
            throw new Error("You are not following this user");
        }

        return follow;
    }
}

