import { Router } from 'express';
import { getAdminProfile, loginAdmin, registerAdmin } from '../controllers/authController.js';
import { authenticateAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/login', loginAdmin);
router.post('/register', authenticateAdmin, registerAdmin);
router.get('/me', authenticateAdmin, getAdminProfile);

export default router;
