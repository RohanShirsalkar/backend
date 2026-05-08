import mongoose, { Document, Schema } from 'mongoose';

export interface ICategory extends Document {
  name: string;
  type: 'veg' | 'non-veg' | 'both';
  isActive: boolean;
}

const CategorySchema = new Schema<ICategory>({
  name: { type: String, required: true },
  type: { type: String, enum: ['veg', 'non-veg', 'both'], required: true },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export interface IMenuItem extends Document {
  name: string;
  categoryId: mongoose.Types.ObjectId;
  price: number;
  type: 'veg' | 'non-veg';
  isAvailable: boolean;
}

const MenuItemSchema = new Schema<IMenuItem>({
  name: { type: String, required: true },
  categoryId: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
  price: { type: Number, required: true },
  type: { type: String, enum: ['veg', 'non-veg'], required: true },
  isAvailable: { type: Boolean, default: true }
}, { timestamps: true });

export const Category = mongoose.model<ICategory>('Category', CategorySchema);
export const MenuItem = mongoose.model<IMenuItem>('MenuItem', MenuItemSchema);