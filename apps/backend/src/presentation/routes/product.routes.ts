import { Router } from 'express';
import { getProducts, getCategories, getProductById, createProduct } from '../controllers/product.controller';
import { authMiddleware } from '../../infrastructure/middleware/auth.middleware';

const router = Router();

router.get('/', getProducts);
router.get('/categories', getCategories);
router.get('/:id', getProductById);
router.post('/', authMiddleware(['ADMIN']), createProduct);

export default router;
