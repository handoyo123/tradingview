import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any)?.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const [totalUsers, totalTrades, activeTrades, subscriptions] = await Promise.all([
    prisma.user.count(),
    prisma.position.count(),
    prisma.position.count({ where: { status: 'OPEN' } }),
    prisma.subscription.count({ where: { status: 'ACTIVE' } }),
  ]);

  // Rough revenue estimate
  const proCount = await prisma.user.count({ where: { subscription: 'PRO' } });
  const vipCount = await prisma.user.count({ where: { subscription: 'VIP' } });
  const totalRevenue = proCount * 10 + vipCount * 50;

  return NextResponse.json({
    stats: { totalUsers, totalTrades, activeTrades, totalRevenue, proCount, vipCount },
  });
}
