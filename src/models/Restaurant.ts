import mongoose, { Document, Schema } from 'mongoose';

export interface IFloor extends Document {
  name: string;
  floorNumber: number;
  totalTables: number;
}

const FloorSchema = new Schema<IFloor>({
  name: { type: String, required: true },
  floorNumber: { type: Number, required: true },
  totalTables: { type: Number, required: true }
}, { timestamps: true });

export interface ITable extends Document {
  tableNumber: string;
  floorId: mongoose.Types.ObjectId;
  status: 'open' | 'occupied';
}

const TableSchema = new Schema<ITable>({
  tableNumber: { type: String, required: true },
  floorId: { type: Schema.Types.ObjectId, ref: 'Floor', required: true },
  status: { type: String, enum: ['open', 'occupied'], default: 'open' }
}, { timestamps: true });

export const Floor = mongoose.model<IFloor>('Floor', FloorSchema);
export const Table = mongoose.model<ITable>('Table', TableSchema);