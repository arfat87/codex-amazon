import { Router } from 'express';
import { body } from 'express-validator';
import { confirmPayment, createIntent, history, refund, webhook } from '../controllers/payment.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';

const router = Router();

router.post('/webhook', webhook);
router.use(authenticate);
router.post('/create-intent', [body('amount').isNumeric()], validate, createIntent);
router.post('/confirm', [body('orderId').notEmpty(), body('paymentIntentId').notEmpty()], validate, confirmPayment);
router.get('/history', history);
router.post('/refund', [body('paymentId').notEmpty()], validate, refund);

export default router;
