import { Router } from 'express';
import { allOrders, analytics, approveProduct, banUser, changeRole, createCoupon, deleteCoupon, listCoupons, pendingProducts, rejectProduct, users } from '../controllers/admin.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { authorize } from '../middleware/role.middleware.js';

const router = Router();
router.use(authenticate, authorize(['admin']));

router.get('/users', users);
router.patch('/users/:id/role', changeRole);
router.patch('/users/:id/ban', banUser);
router.get('/products/pending', pendingProducts);
router.patch('/products/:id/approve', approveProduct);
router.patch('/products/:id/reject', rejectProduct);
router.get('/orders', allOrders);
router.get('/analytics', analytics);
router.post('/coupons', createCoupon);
router.get('/coupons', listCoupons);
router.delete('/coupons/:id', deleteCoupon);

export default router;
