import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create chat rooms
  const rooms = await Promise.all([
    prisma.chatRoom.upsert({
      where: { id: 1 },
      update: {},
      create: { id: 1, name: 'General', description: 'General discussion', tier_required: 'FREE' },
    }),
    prisma.chatRoom.upsert({
      where: { id: 2 },
      update: {},
      create: { id: 2, name: 'XAUUSD Signals', description: 'Gold trading signals', tier_required: 'PRO' },
    }),
    prisma.chatRoom.upsert({
      where: { id: 3 },
      update: {},
      create: { id: 3, name: 'Education', description: 'Trading education & tips', tier_required: 'FREE' },
    }),
    prisma.chatRoom.upsert({
      where: { id: 4 },
      update: {},
      create: { id: 4, name: 'VIP Lounge', description: 'Premium trading room', tier_required: 'VIP' },
    }),
  ]);
  console.log(`✅ Created ${rooms.length} chat rooms`);

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@scalppro.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@scalppro.com',
      password_hash: adminPassword,
      role: 'ADMIN',
      virtual_balance: 100000,
      subscription: 'VIP',
    },
  });
  console.log(`✅ Created admin user: ${admin.email}`);

  // Create leaderboard for admin
  await prisma.leaderboard.upsert({
    where: { user_id: admin.id },
    update: {},
    create: {
      user_id: admin.id,
      total_trades: 0,
      wins: 0,
      losses: 0,
      total_profit: 0,
      winrate: 0,
      streak: 0,
    },
  });

  // Create demo users
  const demoUsers = [
    { name: 'Budi Trader', email: 'budi@demo.com', subscription: 'PRO' as const },
    { name: 'Siti Gold', email: 'siti@demo.com', subscription: 'VIP' as const },
    { name: 'Andi Scalper', email: 'andi@demo.com', subscription: 'FREE' as const },
  ];

  for (const u of demoUsers) {
    const pw = await bcrypt.hash('demo1234', 12);
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        name: u.name,
        email: u.email,
        password_hash: pw,
        subscription: u.subscription,
        virtual_balance: 10000 + Math.random() * 5000,
      },
    });

    await prisma.leaderboard.upsert({
      where: { user_id: user.id },
      update: {},
      create: {
        user_id: user.id,
        total_trades: Math.floor(Math.random() * 50),
        wins: Math.floor(Math.random() * 40),
        losses: Math.floor(Math.random() * 10),
        total_profit: (Math.random() - 0.3) * 1000,
        winrate: 50 + Math.random() * 40,
        streak: Math.floor(Math.random() * 8),
      },
    });
  }
  console.log(`✅ Created ${demoUsers.length} demo users`);

  console.log('🎉 Seed complete!');
  console.log('');
  console.log('Login credentials:');
  console.log('  Admin: admin@scalppro.com / admin123');
  console.log('  Pro:   budi@demo.com / demo1234');
  console.log('  VIP:   siti@demo.com / demo1234');
  console.log('  Free:  andi@demo.com / demo1234');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
