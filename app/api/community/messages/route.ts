import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const room_id = parseInt(searchParams.get('room_id') || '1');

  const messages = await prisma.message.findMany({
    where: { room_id },
    include: { user: { select: { name: true, subscription: true } } },
    orderBy: { created_at: 'asc' },
    take: 100,
  });

  return NextResponse.json({ messages });
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { room_id, content } = await req.json();
  if (!content?.trim()) return NextResponse.json({ error: 'Message required' }, { status: 400 });

  const userId = parseInt((session.user as any).id);

  const message = await prisma.message.create({
    data: { room_id, user_id: userId, content: content.trim() },
    include: { user: { select: { name: true, subscription: true } } },
  });

  return NextResponse.json({ message }, { status: 201 });
}
