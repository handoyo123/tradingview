import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { getUserBalance } from '@/lib/trading-engine';

/**
 * GET /api/positions - Get all open positions for the current user
 */
export async function GET() {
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

    const [positions, balance] = await Promise.all([
      prisma.position.findMany({
        where: {
          user_id: user.id,
          status: 'OPEN',
        },
        orderBy: { opened_at: 'desc' },
      }),
      getUserBalance(user.id),
    ]);

    return NextResponse.json({ positions, balance });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch positions';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
