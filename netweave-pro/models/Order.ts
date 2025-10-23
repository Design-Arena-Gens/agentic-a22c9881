import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IOrder extends Document {
  orderId: string;
  userId: string;
  productId: string;
  productName: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  stripePaymentId?: string;
  commissions: {
    level1?: { userId: string; amount: number };
    level2?: { userId: string; amount: number };
    level3?: { userId: string; amount: number };
  };
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema: Schema = new Schema(
  {
    orderId: { type: String, required: true, unique: true },
    userId: { type: String, required: true },
    productId: { type: String, required: true },
    productName: { type: String, required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' },
    stripePaymentId: { type: String },
    commissions: {
      level1: {
        userId: { type: String },
        amount: { type: Number },
      },
      level2: {
        userId: { type: String },
        amount: { type: Number },
      },
      level3: {
        userId: { type: String },
        amount: { type: Number },
      },
    },
  },
  {
    timestamps: true,
  }
);

const Order: Model<IOrder> = mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);

export default Order;
