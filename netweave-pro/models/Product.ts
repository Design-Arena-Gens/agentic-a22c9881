import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  description: string;
  price: number;
  type: 'digital' | 'physical';
  category: string;
  imageUrl: string;
  commission: {
    level1: number;
    level2: number;
    level3: number;
  };
  stock?: number;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    type: { type: String, enum: ['digital', 'physical'], required: true },
    category: { type: String, required: true },
    imageUrl: { type: String, default: '/placeholder-product.jpg' },
    commission: {
      level1: { type: Number, default: 20 },
      level2: { type: Number, default: 10 },
      level3: { type: Number, default: 5 },
    },
    stock: { type: Number },
    active: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

const Product: Model<IProduct> = mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;
