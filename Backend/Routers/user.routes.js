import {Router} from 'express';
import {getUsers, getUserById, postUser, updateUser, deleteUser, getUserPoints, updateUserPoints} from '../Controllers/user.controller.js';

const router = Router();

router.get('/users', getUsers);
router.get('/users/:id', getUserById);
router.post('/users', postUser);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);
router.get('/users/:id/points', getUserPoints);
router.put('/users/:id/points', updateUserPoints);

export default router;
