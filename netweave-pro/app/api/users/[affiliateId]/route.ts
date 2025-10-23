import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import Order from '@/models/Order';

export async function GET(req: NextRequest, { params }: { params: Promise<{ affiliateId: string }> }) {
  try {
    await dbConnect();

    const { affiliateId } = await params;
    const user = await User.findOne({ affiliateId }).select('-password');

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Get recent orders
    const orders = await Order.find({ userId: affiliateId })
      .sort({ createdAt: -1 })
      .limit(10);

    // Get downline count
    const downlineCount = user.downline.length;

    return NextResponse.json({
      user: {
        ...user.toObject(),
        downlineCount,
        recentOrders: orders,
      },
    });
  } catch (error: any) {
    console.error('Error fetching user:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
