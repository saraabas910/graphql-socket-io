import { Router } from 'express';
import { guard } from '../../lib/auth/guard.js';
import { multerUploadSingle } from '../../lib/media/multer.js';
import { TOKENS } from '../../lib/di/tokens.js';
import { container } from 'tsyringe';
import { UserController } from './controller/user.controller.js';

const userController = container.resolve<UserController>(TOKENS.UserController);
const router = Router();

router.get('/profile', guard, userController.getProfile);

router.patch('/profile', guard, userController.updateProfile);
router.post('/:id/follow', guard, userController.follow);

router.delete('/:id/follow', guard, userController.unfollow);
router.get('/search', guard, userController.searchUsers);
router.patch(
    '/profile-picture',
    guard,
    multerUploadSingle('profilePicture'),
    userController.uploadProfilePicture
);
router.post('/pic-url',guard,userController.getUrl )
router.post('/friend-request', guard, userController.createFriendRequest);
router.post('/accept-friend-request/:requestId', guard, userController.acceptFriendRequest);
router.post('/reject-friend-request/:requestId', guard, userController.rejectFriendRequest);
router.post('/block-user', guard, userController.blockUser);
router.get('/friend-requests', guard, userController.getAllrequests);
router.post('/group', guard ,userController.createGroup)
router.get('/groups', guard ,userController.getMyGroup)
router.get('/frinds', guard ,userController.getFriends)
router.get('/messages/private/;friendId', guard, userController.getPrivteMessages)
router.get('/messages/group/;groupId', guard, userController.getGroupMessages)
export default router;