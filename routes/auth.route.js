import express from 'express';
import {signup,login,getUserInfo} from '../controllers/auth.controller.js';
import { protectRoute } from '../middlewares/auth.middleware.js';

const router=express.Router();

router.post('/signup',signup);
router.post('/login',login);
router.get('/me',protectRoute,getUserInfo);

export default router;
