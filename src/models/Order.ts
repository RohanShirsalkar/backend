import mongoose, { Document, Schema } from 'mongoose';

export interface IOrderItem {
  menuItemId: mongoose.Types.ObjectId;
  name: string;
  quantity: number;
  price: number;
  total: number;
  isCancelled: boolean;
}

export interface IOrder extends Document {
  orderNumber: string;
  type: 'dine-in' | 'parcel';
  floorId?: mongoose.Types.ObjectId;
  tableId?: mongoose.Types.ObjectId;
  items: IOrderItem[];
  totalAmount: number;
  status: 'active' | 'closed';
  createdBy: mongoose.Types.ObjectId;
}

const OrderItemSchema = new Schema<IOrderItem>({
  menuItemId: { type: Schema.Types.ObjectId, ref: 'MenuItem', required: true },
  name: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  total: { type: Number, required: true },
  isCancelled: { type: Boolean, default: false }
});

const OrderSchema = new Schema<IOrder>({
  orderNumber: { type: String, required: true, unique: true },
  type: { type: String, enum: ['dine-in', 'parcel'], required: true },
  floorId: { type: Schema.Types.ObjectId, ref: 'Floor' },
  tableId: { type: Schema.Types.ObjectId, ref: 'Table' },
  items: [OrderItemSchema],
  totalAmount: { type: Number, required: true, default: 0 },
  status: { type: String, enum: ['active', 'closed'], default: 'active' },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export default mongoose.model<IOrder>('Order', OrderSchema);