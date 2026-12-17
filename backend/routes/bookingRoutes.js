import { Router } from 'express';
import {
  createBooking,
  deleteBooking,
  getAllBookings,
  updateBookingStatus,
} from '../controllers/bookingController.js';
import { authenticateAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/', createBooking);
router.get('/', authenticateAdmin, getAllBookings);
router.patch('/:id', authenticateAdmin, updateBookingStatus);
router.delete('/:id', authenticateAdmin, deleteBooking);

export default router;
