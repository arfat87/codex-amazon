import { Router } from 'express';
import { analytics, dashboard, markShipped, ownProducts, registerSeller, sellerOrders } from '../controllers/seller.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { authorize } from '../middleware/role.middleware.js';

const router = Router();
router.use(authenticate);

router.post('/register', registerSeller);
router.get('/dashboard', authorize(['seller', 'admin']), dashboard);
router.get('/products', authorize(['seller', 'admin']), ownProducts);
router.get('/orders', authorize(['seller', 'admin']), sellerOrders);
router.patch('/orders/:id/ship', authorize(['seller', 'admin']), markShipped);
router.get('/analytics', authorize(['seller', 'admin']), analytics);

export default router;
