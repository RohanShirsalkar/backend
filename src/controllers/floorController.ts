import { Request, Response, NextFunction } from 'express';
import { Floor, Table } from '../models/Restaurant';

// GET /api/floors
export const getFloors = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const floors = await Floor.find().sort({ floorNumber: 1 });
    
    // Enrich floor data with live table counts
    const enrichedFloors = await Promise.all(floors.map(async (floor) => {
      const activeTables = await Table.countDocuments({ 
        floorId: floor._id, 
        status: 'open' 
      });
      return {
        ...floor.toObject(),
        activeTables // Tables currently available
      };
    }));

    res.json({ success: true, data: enrichedFloors });
  } catch (error) {
    next(error);
  }
};

// POST /api/floors
export const createFloor = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, floorNumber, totalTables } = req.body;

    // 1. Create the Floor
    const floor = await Floor.create({ name, floorNumber, totalTables });

    // 2. Auto-generate Table records
    const tablesToCreate = [];
    for (let i = 1; i <= totalTables; i++) {
      tablesToCreate.push({
        tableNumber: `T${i}`, // e.g., T1, T2, T3...
        floorId: floor._id,
        status: 'open'
      });
    }
    await Table.insertMany(tablesToCreate);

    res.status(201).json({ success: true, data: floor });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/floors/:id
export const updateFloor = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const floor = await Floor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!floor) {
      res.status(404);
      throw new Error('Floor not found');
    }
    res.json({ success: true, data: floor });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/floors/:id
export const deleteFloor = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const floor = await Floor.findById(req.params.id);
    if (!floor) {
      res.status(404);
      throw new Error('Floor not found');
    }

    // Delete associated tables first
    await Table.deleteMany({ floorId: floor._id });
    await floor.deleteOne();

    res.json({ success: true, message: 'Floor and its tables deleted' });
  } catch (error) {
    next(error);
  }
};