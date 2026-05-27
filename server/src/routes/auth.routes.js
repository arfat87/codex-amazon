import { Router } from 'express';
import { body } from 'express-validator';
import { forgotPassword, login, logout, me, refresh, register, resetPassword, verifyEmail } from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';

const router = Router();

router.post('/register', [body('name').isLength({ min: 2 }), body('email').isEmail(), body('password').isLength({ min: 8 })], validate, register);
router.post('/login', [body('email').isEmail(), body('password').notEmpty()], validate, login);
router.post('/logout', logout);
router.post('/refresh', refresh);
router.post('/forgot-password', [body('email').isEmail()], validate, forgotPassword);
router.post('/reset-password', [body('token').notEmpty(), body('password').isLength({ min: 8 })], validate, resetPassword);
router.post('/verify-email', [body('token').notEmpty()], validate, verifyEmail);
router.get('/me', authenticate, me);

export default router;
