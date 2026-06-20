import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const leaderboard = await prisma.leaderboard.findMany({
    include: {
      user: { select: { name: true, email: true, subscription: true } },
    },
    orderBy: { total_profit: 'desc' },
    take: 50,
  });

  return NextResponse.json({ leaderboard });
}
