import { Router } from 'express';
import { body } from 'express-validator';
import { categoryWithProducts, createCategory, deleteCategory, listCategories, updateCategory } from '../controllers/category.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
import { authorize } from '../middleware/role.middleware.js';
import { validate } from '../middleware/validate.middleware.js';

const router = Router();

router.get('/', listCategories);
router.get('/:slug', categoryWithProducts);
router.post('/', authenticate, authorize(['admin']), [body('name').notEmpty(), body('slug').notEmpty()], validate, createCategory);
router.put('/:id', authenticate, authorize(['admin']), updateCategory);
router.delete('/:id', authenticate, authorize(['admin']), deleteCategory);

export default router;
