import {container} from 'tsyringe';
import { UserRepository } from '../../modules/user/repository/user.repository.js';
import { UserService } from '../../modules/user/service/user.service.js';
import { UserController } from '../../modules/user/controller/user.controller.js';
import { PostRepository } from '../../modules/post/repository/post.repository.js';
import { PostService } from '../../modules/post/service/post.service.js';
import { PostController } from '../../modules/post/controller/post.controller.js';
import { CommentRepository } from '../../modules/comment/repository/comment.repository.js';
import { CommentService } from '../../modules/comment/service/comment.service.js';
import { CommentController } from '../../modules/comment/controller/comment.controller.js';
import { FollowService } from '../../modules/user/service/follow.service.js';
import { TOKENS } from './tokens.js';   
import { s3Cloud } from '../cloud/init.js';
import { cacheProvider } from '../cache/init.js';
import { mailjetProvider } from '../email/init.js';
import { AuthRepository } from '../../modules/auth/repository/auth.repository.js';
import { AuthService } from '../../modules/auth/service/auth.service.js';
import { AuthController } from '../../modules/auth/controller/auth.controller.js';
import { firebaseConfig } from '../email/firebase.js';
import { FriendRequestRepository } from '../../modules/user/repository/friend-request.repository.js';
import { FriendListRepository } from '../../modules/user/repository/friend-list.repository.js';
import { BlockListRepository } from '../../modules/user/repository/block-list.repository.js';
import { FollowRepository } from '../../modules/user/repository/follow.repository.js';
import { MessageRepository } from '../../modules/user/repository/message.repository.js';
import { GroupRepository } from '../../modules/user/repository/group.repository.js';
import { NotificationRepository } from '../../modules/notification/repository/notification.repository.js';
import { NotificationService } from '../../modules/notification/service/notification.service.js';
import { NotificationController } from '../../modules/notification/controller/notification.controller.js';
//auth
container.registerSingleton(TOKENS.authService, AuthService);
container.registerSingleton(TOKENS.authController, AuthController);
container.registerSingleton(TOKENS.authRepository, AuthRepository);
//users
container.registerSingleton(TOKENS.UserRepository, UserRepository );
container.registerSingleton(TOKENS.UserService, UserService);
container.registerSingleton(TOKENS.UserController, UserController);
container.registerSingleton(TOKENS.FriendRequestRepository, FriendRequestRepository );
container.registerSingleton(TOKENS.FriendListRepository, FriendListRepository );
container.registerSingleton(TOKENS.BlockListRepository, BlockListRepository );
container.registerSingleton(TOKENS.MessageRepository, MessageRepository)
container.registerSingleton(TOKENS.GroupRepository , GroupRepository)

//posts

container.registerSingleton(TOKENS.PostRepository, PostRepository );
container.registerSingleton(TOKENS.PostService, PostService);
container.registerSingleton(TOKENS.PostController, PostController);

//comment 

container.registerSingleton(TOKENS.CommentRepository, CommentRepository );
container.registerSingleton(TOKENS.CommentService, CommentService);
container.registerSingleton(TOKENS.CommentController, CommentController);


//utils
container.registerInstance(TOKENS.s3Cloud, s3Cloud);
container.registerInstance(TOKENS.cacheProvider, cacheProvider);
container.registerInstance(TOKENS.mailjetProvider, mailjetProvider);
container.registerInstance(TOKENS.firebaseProvider, firebaseConfig);
container.registerSingleton(TOKENS.FollowService, FollowService);
container.registerSingleton(TOKENS.FollowRepository, FollowRepository);

//Notification
container.registerSingleton(TOKENS.NotificationRepository, NotificationRepository);
container.registerSingleton(TOKENS.NotificationService, NotificationService);
container.registerSingleton(TOKENS.NotificationController, NotificationController);