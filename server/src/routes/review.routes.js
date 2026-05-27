import { Router } from 'express';
import { body } from 'express-validator';
import { createReview, deleteReview, markHelpful, productReviews, reportReview, reviewSummary, updateReview } from '../controllers/review.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';

const router = Router();

router.get('/product/:productId', productReviews);
router.get('/summary/:productId', reviewSummary);
router.post('/', authenticate, [body('product').notEmpty(), body('rating').isInt({ min: 1, max: 5 }), body('title').notEmpty(), body('body').notEmpty()], validate, createReview);
router.put('/:id', authenticate, updateReview);
router.delete('/:id', authenticate, deleteReview);
router.post('/:id/helpful', authenticate, markHelpful);
router.post('/:id/report', authenticate, reportReview);

export default router;
