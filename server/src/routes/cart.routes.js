import { Router } from 'express';
import { body } from 'express-validator';
import { addItem, clearCart, getCart, moveToCart, removeItem, saveForLater, updateItem } from '../controllers/cart.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';

const router = Router();
router.use(authenticate);

router.get('/', getCart);
router.post('/add', [body('productId').notEmpty(), body('quantity').optional().isInt({ min: 1 })], validate, addItem);
router.put('/update', [body('itemId').notEmpty(), body('quantity').isInt({ min: 1 })], validate, updateItem);
router.delete('/remove/:itemId', removeItem);
router.delete('/clear', clearCart);
router.post('/save-for-later/:itemId', saveForLater);
router.post('/move-to-cart/:itemId', moveToCart);

export default router;
