import mongoose from 'mongoose';
import { hashPassword, generateAffiliateId } from '../lib/auth';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/netweave';

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  phone: String,
  affiliateId: String,
  referredBy: String,
  role: String,
  earnings: Number,
  totalSales: Number,
  downline: [String],
}, { timestamps: true });

const ProductSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  type: String,
  category: String,
  imageUrl: String,
  commission: {
    level1: Number,
    level2: Number,
    level3: Number,
  },
  stock: Number,
  active: Boolean,
}, { timestamps: true });

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    const User = mongoose.models.User || mongoose.model('User', UserSchema);
    const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const adminPassword = await hashPassword('admin123');
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@netweave.com',
      password: adminPassword,
      affiliateId: generateAffiliateId(),
      role: 'admin',
      earnings: 0,
      totalSales: 0,
      downline: [],
    });
    console.log('Created admin user:', admin.email);

    // Create sample products
    const products = [
      {
        name: 'Digital Marketing Masterclass',
        description: 'Complete course on digital marketing strategies, SEO, and social media marketing.',
        price: 297,
        type: 'digital',
        category: 'Courses',
        commission: { level1: 30, level2: 15, level3: 5 },
        active: true,
      },
      {
        name: 'MLM Success Blueprint',
        description: 'Step-by-step guide to building a successful MLM business from scratch.',
        price: 197,
        type: 'digital',
        category: 'E-books',
        commission: { level1: 25, level2: 12, level3: 7 },
        active: true,
      },
      {
        name: 'Premium Wellness Kit',
        description: 'Complete wellness package with supplements, vitamins, and health tracking tools.',
        price: 149,
        type: 'physical',
        category: 'Health',
        commission: { level1: 20, level2: 10, level3: 5 },
        stock: 100,
        active: true,
      },
      {
        name: 'Business Automation Suite',
        description: 'Software suite for automating your business processes and increasing productivity.',
        price: 497,
        type: 'digital',
        category: 'Software',
        commission: { level1: 35, level2: 18, level3: 8 },
        active: true,
      },
      {
        name: 'Personal Development Pack',
        description: 'Collection of personal development books, audiobooks, and video training.',
        price: 127,
        type: 'digital',
        category: 'Self-Help',
        commission: { level1: 22, level2: 11, level3: 6 },
        active: true,
      },
    ];

    for (const productData of products) {
      const product = await Product.create(productData);
      console.log('Created product:', product.name);
    }

    console.log('Seed completed successfully!');
    console.log('\nLogin credentials:');
    console.log('Admin - Email: admin@netweave.com, Password: admin123');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seed();
