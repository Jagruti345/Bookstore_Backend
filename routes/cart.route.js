import express from 'express';
import { addToCart,getUserCart } from '../controllers/cart.controller.js';
import { protectRoute } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/add/:bookId',protectRoute, addToCart);
router.get('/', protectRoute,getUserCart);

export default router;