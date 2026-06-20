import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { randomUUID } from 'crypto';

/**
 * POST /api/topup - Create a new top-up request
 * Body: { amount: number, paymentMethod: 'BANK_TRANSFER' | 'E_WALLET' | 'CREDIT_CARD' }
 */
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const body = await request.json();
    const { amount, paymentMethod } = body;

    // Validation
    if (!amount || amount < 10 || amount > 100000) {
      return NextResponse.json(
        { error: 'Amount must be between $10 and $100,000' },
        { status: 400 }
      );
    }

    if (!paymentMethod || !['BCA', 'GOPAY', 'DANA', 'OVO'].includes(paymentMethod)) {
      return NextResponse.json({ error: 'Invalid payment method' }, { status: 400 });
    }

    // Create top-up record
    const topup = await prisma.topUp.create({
      data: {
        user_id: user.id,
        amount,
        payment_method: paymentMethod,
        transaction_id: `TX-${randomUUID().slice(0, 8).toUpperCase()}`,
        status: 'COMPLETED', // Auto-complete for demo (in production: PENDING until payment confirmed)
        completed_at: new Date(),
      },
    });

    // Update user balance
    await prisma.user.update({
      where: { id: user.id },
      data: {
        virtual_balance: {
          increment: amount,
        },
      },
    });

    return NextResponse.json({
      success: true,
      topup,
      newBalance: user.virtual_balance + amount,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Top-up failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/**
 * GET /api/topup - Get top-up history for current user
 */
export async function GET() {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        topups: {
          orderBy: { created_at: 'desc' },
          take: 20,
        },
      },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({ topups: user.topups });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch top-ups';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
