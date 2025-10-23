import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  phone?: string;
  affiliateId: string;
  referredBy?: string;
  role: 'user' | 'admin';
  earnings: number;
  totalSales: number;
  downline: string[];
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String },
    affiliateId: { type: String, unique: true, required: true },
    referredBy: { type: String },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    earnings: { type: Number, default: 0 },
    totalSales: { type: Number, default: 0 },
    downline: [{ type: String }],
  },
  {
    timestamps: true,
  }
);

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
