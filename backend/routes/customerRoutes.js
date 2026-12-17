import { Router } from 'express';
import {
  createCustomer,
  deleteCustomer,
  getAllCustomers,
  updateCustomer,
} from '../controllers/customerController.js';
import { authenticateAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.use(authenticateAdmin);
router.get('/', getAllCustomers);
router.post('/', createCustomer);
router.put('/:id', updateCustomer);
router.delete('/:id', deleteCustomer);

export default router;
