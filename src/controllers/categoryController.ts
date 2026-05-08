import { Request, Response, NextFunction } from 'express';
import { Category } from '../models/Menu';

export const getCategories = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    res.json({ success: true, data: categories });
  } catch (error) {
    next(error);
  }
};

export const createCategory = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, type } = req.body;
    const existing = await Category.findOne({ name });
    if (existing) {
      res.status(400);
      throw new Error('Category already exists');
    }

    const category = await Category.create({ name, type });
    res.status(201).json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!category) {
      res.status(404);
      throw new Error('Category not found');
    }
    res.json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
};