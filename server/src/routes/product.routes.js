import { Router } from 'express';
import { body } from 'express-validator';
import { boughtTogether, createProduct, deleteProduct, getProduct, listProducts, relatedProducts, updateProduct, updateStock } from '../controllers/product.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { authorize } from '../middleware/role.middleware.js';
import { validate } from '../middleware/validate.middleware.js';

const router = Router();

router.get('/', listProducts);
router.get('/:id/related', relatedProducts);
router.get('/:id/bought-together', boughtTogether);
router.get('/:id', getProduct);
router.post('/', authenticate, authorize(['seller', 'admin']), [body('title').notEmpty(), body('price').isNumeric(), body('category').notEmpty()], validate, createProduct);
router.put('/:id', authenticate, authorize(['seller', 'admin']), updateProduct);
router.delete('/:id', authenticate, authorize(['seller', 'admin']), deleteProduct);
router.patch('/:id/stock', authenticate, authorize(['seller', 'admin']), [body('stock').isNumeric()], validate, updateStock);

export default router;
