import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { openPosition, closePosition } from '@/lib/trading-engine';
import { prisma } from '@/lib/prisma';

/**
 * POST /api/trade - Open a new position
 * Body: { direction: 'BUY' | 'SELL', lotSize: number, price: number }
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
    const { direction, lotSize, price } = body;

    // Validation
    if (!direction || !['BUY', 'SELL'].includes(direction)) {
      return NextResponse.json({ error: 'Invalid direction' }, { status: 400 });
    }

    if (!lotSize || ![0.01, 0.05, 0.1].includes(lotSize)) {
      return NextResponse.json({ error: 'Invalid lot size' }, { status: 400 });
    }

    if (!price || price <= 0) {
      return NextResponse.json({ error: 'Invalid price' }, { status: 400 });
    }

    const position = await openPosition(user.id, direction, price, lotSize);

    return NextResponse.json({ position }, { status: 201 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Trade execution failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

/**
 * DELETE /api/trade - Close a position
 * Body: { positionId: number, exitPrice: number }
 */
export async function DELETE(request: NextRequest) {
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
    const { positionId, exitPrice } = body;

    if (!positionId || !exitPrice) {
      return NextResponse.json(
        { error: 'positionId and exitPrice are required' },
        { status: 400 }
      );
    }

    // Verify ownership
    const position = await prisma.position.findUnique({
      where: { id: positionId },
    });

    if (!position) {
      return NextResponse.json({ error: 'Position not found' }, { status: 404 });
    }

    if (position.user_id !== user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const result = await closePosition(positionId, exitPrice);

    return NextResponse.json(result);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to close position';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
