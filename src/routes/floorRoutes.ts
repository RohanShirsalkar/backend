import express from 'express';
import { getFloors, createFloor, updateFloor, deleteFloor } from '../controllers/floorController';
import { protect, adminOnly } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/')
  .get(protect, getFloors)
  .post(protect, adminOnly, createFloor);

router.route('/:id')
  .patch(protect, adminOnly, updateFloor)
  .delete(protect, adminOnly, deleteFloor);

export default router;