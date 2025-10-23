import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { hashPassword, generateAffiliateId, generateToken } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    await dbConnect();

    const { name, email, password, phone, referralCode } = await req.json();

    // Validate input
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Name, email, and password are required' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      );
    }

    // Verify referral code if provided
    let referredBy = null;
    if (referralCode) {
      const referrer = await User.findOne({ affiliateId: referralCode });
      if (!referrer) {
        return NextResponse.json(
          { error: 'Invalid referral code' },
          { status: 400 }
        );
      }
      referredBy = referralCode;
    }

    // Create new user
    const hashedPassword = await hashPassword(password);
    const affiliateId = generateAffiliateId();

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      affiliateId,
      referredBy,
      role: 'user',
    });

    // Update referrer's downline
    if (referredBy) {
      await User.findOneAndUpdate(
        { affiliateId: referredBy },
        { $push: { downline: affiliateId } }
      );
    }

    // Generate token
    const token = generateToken({ userId: user._id, affiliateId: user.affiliateId });

    return NextResponse.json({
      message: 'User registered successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        affiliateId: user.affiliateId,
      },
      token,
    });
  } catch (error: any) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
