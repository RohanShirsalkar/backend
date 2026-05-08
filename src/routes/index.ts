import express from 'express';
import authRoutes from './authRoutes';
import categoryRoutes from './categoryRoutes';
import menuRoutes from './menuRoutes';
import floorRoutes from './floorRoutes';
// import orderRoutes from './orderRoutes'; // Add others similarly

const router = express.Router();
router.use('/auth', authRoutes);
router.use('/categories', categoryRoutes);
router.use('/menu', menuRoutes);
router.use('/floors', floorRoutes);
// router.use('/orders', orderRoutes);

export default router;