import { Router } from 'express';
import { body } from 'express-validator';
import { addAddress, deleteAddress, deletePaymentMethod, getProfile, listAddresses, paymentMethods, updateAddress, updateProfile } from '../controllers/user.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';

const router = Router();
router.use(authenticate);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);
router.get('/addresses', listAddresses);
router.post('/addresses', [body('fullName').notEmpty(), body('phone').isLength({ min: 10 }), body('pinCode').isLength({ min: 6 })], validate, addAddress);
router.put('/addresses/:id', updateAddress);
router.delete('/addresses/:id', deleteAddress);
router.get('/payment-methods', paymentMethods);
router.delete('/payment-methods/:id', deletePaymentMethod);

export default router;
