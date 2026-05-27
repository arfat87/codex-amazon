import { Router } from 'express';
import { body } from 'express-validator';
import { addToWishlist, createWishlist, deleteWishlist, listWishlists, removeFromWishlist, updateWishlist } from '../controllers/wishlist.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';

const router = Router();
router.use(authenticate);

router.get('/', listWishlists);
router.post('/', [body('name').notEmpty()], validate, createWishlist);
router.post('/:id/add', [body('productId').notEmpty()], validate, addToWishlist);
router.delete('/:id/remove/:productId', removeFromWishlist);
router.put('/:id', updateWishlist);
router.delete('/:id', deleteWishlist);

export default router;
