import express from 'express';
import ROUTES from '../constants/apiRoutes.js';
import { getUserData, loginUser, registerUser } from '../controllers/userController.js';

const userRoutes = express.Router();

userRoutes.post(`/${ROUTES.REGISTER}`,registerUser);
userRoutes.post(`/${ROUTES.LOGIN}`,loginUser);
userRoutes.get(`/${ROUTES.USERDATA}`, getUserData);

export default userRoutes;