import express from 'express';
import authRoutes from './authRoutes';
import categoryRoutes from './categoryRoutes';
// import orderRoutes from './orderRoutes'; // Add others similarly

const router = express.Router();
router.use('/auth', authRoutes);
router.use('/categories', categoryRoutes);
// router.use('/orders', orderRoutes);

export default router;