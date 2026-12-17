import { Router } from 'express';
import {
  createCar,
  deleteCar,
  getAllCars,
  getCarById,
  updateCar,
} from '../controllers/carController.js';
import { authenticateAdmin } from '../middleware/authMiddleware.js';
import { uploadCarImage } from '../middleware/uploadMiddleware.js';

const router = Router();

router.get('/', getAllCars);
router.get('/:id', getCarById);
router.post('/', authenticateAdmin, uploadCarImage.single('image'), createCar);
router.put('/:id', authenticateAdmin, uploadCarImage.single('image'), updateCar);
router.delete('/:id', authenticateAdmin, deleteCar);

export default router;
