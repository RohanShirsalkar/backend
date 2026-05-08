import express from 'express';
import { getCategories, createCategory, updateCategory } from '../controllers/categoryController';
import { protect, adminOnly } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/')
  .get(protect, getCategories)
  .post(protect, adminOnly, createCategory);

router.route('/:id')
  .patch(protect, adminOnly, updateCategory);

export default router;