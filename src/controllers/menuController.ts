import { Request, Response, NextFunction } from 'express';
import { MenuItem } from '../models/Menu';

// GET /api/menu
export const getMenuItems = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // .populate() joins the Category data so the frontend receives the actual category name
    const items = await MenuItem.find()
      .populate('categoryId', 'name')
      .sort({ createdAt: -1 });
      
    res.json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
};

// POST /api/menu
export const createMenuItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, categoryId, price, type } = req.body;
    
    // Create the item
    const newItem = await MenuItem.create({ name, categoryId, price, type });
    
    // Populate the category details before sending back the response
    const populatedItem = await MenuItem.findById(newItem._id).populate('categoryId', 'name');
    
    res.status(201).json({ success: true, data: populatedItem });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/menu/:id
export const updateMenuItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate('categoryId', 'name');
      
    if (!item) {
      res.status(404);
      throw new Error('Menu item not found');
    }
    
    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/menu/:id
export const deleteMenuItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
      
    if (!item) {
      res.status(404);
      throw new Error('Menu item not found');
    }
    
    res.json({ success: true, message: 'Menu item deleted successfully' });
  } catch (error) {
    next(error);
  }
};