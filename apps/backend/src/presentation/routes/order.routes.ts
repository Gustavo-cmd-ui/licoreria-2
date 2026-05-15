import { Router } from 'express';
import { createOrder, updateOrderStatus, getOrders, getStats } from '../controllers/order.controller';

const router = Router();

router.get('/', getOrders);
router.get('/stats', getStats);
router.post('/', createOrder);
router.patch('/:id/status', updateOrderStatus);

export default router;
