import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { tier } = await req.json();
  if (!['FREE', 'PRO', 'VIP'].includes(tier)) {
    return NextResponse.json({ error: 'Invalid tier' }, { status: 400 });
  }

  const userId = parseInt((session.user as any).id);

  if (tier === 'FREE') {
    // Downgrade to free immediately
    await prisma.user.update({
      where: { id: userId },
      data: { subscription: 'FREE' },
    });
    // Cancel active subscriptions
    await prisma.subscription.updateMany({
      where: { user_id: userId, status: 'ACTIVE' },
      data: { status: 'CANCELLED' },
    });
    return NextResponse.json({ message: 'Downgraded to Free' });
  }

  // For PRO/VIP - create subscription record
  // In production, redirect to Midtrans payment page
  // For now, activate directly (demo mode)
  const subscription = await prisma.subscription.create({
    data: {
      user_id: userId,
      tier,
      status: 'ACTIVE',
      start_date: new Date(),
      end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
    },
  });

  await prisma.user.update({
    where: { id: userId },
    data: { subscription: tier },
  });

  // TODO: Replace with Midtrans payment redirect
  // const midtransResponse = await snap.createTransaction({ ... })
  // return NextResponse.json({ redirectUrl: midtransResponse.redirect_url })

  return NextResponse.json({ message: `Upgraded to ${tier}`, subscription });
}
