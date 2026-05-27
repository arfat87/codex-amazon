import { Router } from 'express';
import { body } from 'express-validator';
import { cancelOrder, createOrder, getOrder, invoice, listOrders, returnOrder, trackOrder } from '../controllers/order.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';

const router = Router();
router.use(authenticate);

router.post('/', [body('items').isArray({ min: 1 }), body('shippingAddress').notEmpty()], validate, createOrder);
router.get('/', listOrders);
router.get('/:id', getOrder);
router.patch('/:id/cancel', cancelOrder);
router.patch('/:id/return', returnOrder);
router.get('/:id/invoice', invoice);
router.get('/:id/track', trackOrder);

export default router;
