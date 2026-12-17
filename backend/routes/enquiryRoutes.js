import { Router } from 'express';
import {
  createEnquiry,
  deleteEnquiry,
  getAllEnquiries,
  updateEnquiryStatus,
} from '../controllers/enquiryController.js';
import { authenticateAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/', createEnquiry);
router.get('/', authenticateAdmin, getAllEnquiries);
router.patch('/:id', authenticateAdmin, updateEnquiryStatus);
router.delete('/:id', authenticateAdmin, deleteEnquiry);

export default router;
