import { Request, Response, NextFunction } from 'express';
import Order from '../models/Order';
import { Table } from '../models/Restaurant';

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { type, floorId, tableId } = req.body;

        if (!req.user?._id) {
            res.status(401);
            throw new Error('Unauthorized');
        }

        // Generate Order Number
        const count = await Order.countDocuments();
        const orderNumber = type === 'dine-in'
            ? `FLR/TBL${tableId}/ORD${count + 1}`
            : `PAR/ORD${count + 1}`;

        const order = await Order.create({
            orderNumber,
            type,
            floorId,
            tableId,
            createdBy: req.user._id,
            items: [],
            totalAmount: 0
        });

        // Update table status if dine-in
        if (type === 'dine-in' && tableId) {
            await Table.findByIdAndUpdate(tableId, { status: 'occupied' });
        }

        res.status(201).json({ success: true, data: order });
    } catch (error) {
        next(error);
    }
};

export const addItemToOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { menuItemId, name, quantity, price } = req.body;
        const orderId = req.params.id;

        const order = await Order.findById(orderId);
        if (!order) {
            res.status(404);
            throw new Error('Order not found');
        }
        if (order.status === 'closed') {
            res.status(400);
            throw new Error('Cannot add items to a closed order');
        }

        const total = quantity * price;
        order.items.push({ menuItemId, name, quantity, price, total, isCancelled: false });

        // Recalculate total amount
        order.totalAmount = order.items
            .filter(item => !item.isCancelled)
            .reduce((acc, item) => acc + item.total, 0);

        await order.save();
        res.json({ success: true, data: order });
    } catch (error) {
        next(error);
    }
};