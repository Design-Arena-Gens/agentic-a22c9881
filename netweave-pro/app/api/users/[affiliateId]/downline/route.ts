import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { getDownlineTree } from '@/lib/mlm';

export async function GET(req: NextRequest, { params }: { params: Promise<{ affiliateId: string }> }) {
  try {
    await dbConnect();

    const { affiliateId } = await params;
    const tree = await getDownlineTree(affiliateId, 3);

    if (!tree) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ tree });
  } catch (error: any) {
    console.error('Error fetching downline:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
