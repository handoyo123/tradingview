import { prisma } from '@/lib/prisma';

/**
 * Open a new trading position.
 * Deducts margin from the user's virtual balance.
 */
export async function openPosition(
  userId: number,
  direction: 'BUY' | 'SELL',
  entryPrice: number,
  lotSize: number
) {
  // Calculate required margin (simplified: 1% of notional value)
  const notionalValue = entryPrice * lotSize * 100;
  const margin = notionalValue * 0.01;

  // Check user has sufficient balance
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { virtual_balance: true },
  });

  if (!user) {
    throw new Error('User not found');
  }

  if (user.virtual_balance < margin) {
    throw new Error('Insufficient balance for margin');
  }

  // Create position and deduct margin in a transaction
  const [position] = await prisma.$transaction([
    prisma.position.create({
      data: {
        user_id: userId,
        symbol: 'XAUUSD',
        direction,
        entry_price: entryPrice,
        current_price: entryPrice,
        lot_size: lotSize,
        profit: 0,
        status: 'OPEN',
      },
    }),
    prisma.user.update({
      where: { id: userId },
      data: {
        virtual_balance: {
          decrement: margin,
        },
      },
    }),
  ]);

  // Create trade record with the actual position_id
  await prisma.trade.create({
    data: {
      user_id: userId,
      position_id: position.id,
      direction,
      price: entryPrice,
      lot_size: lotSize,
    },
  });

  return position;
}

/**
 * Close an existing position.
 * Calculates P&L and credits it to the user's virtual balance.
 * For XAUUSD: profit = (exitPrice - entryPrice) * lotSize * 100 for BUY
 *             profit = (entryPrice - exitPrice) * lotSize * 100 for SELL
 */
export async function closePosition(positionId: number, exitPrice: number) {
  const position = await prisma.position.findUnique({
    where: { id: positionId },
  });

  if (!position) {
    throw new Error('Position not found');
  }

  if (position.status === 'CLOSED') {
    throw new Error('Position already closed');
  }

  // Calculate P&L
  let pnl: number;
  if (position.direction === 'BUY') {
    pnl = (exitPrice - position.entry_price) * position.lot_size * 100;
  } else {
    pnl = (position.entry_price - exitPrice) * position.lot_size * 100;
  }

  // Return margin + P&L to user balance
  const notionalValue = position.entry_price * position.lot_size * 100;
  const margin = notionalValue * 0.01;
  const totalCredit = margin + pnl;

  const [updatedPosition] = await prisma.$transaction([
    prisma.position.update({
      where: { id: positionId },
      data: {
        status: 'CLOSED',
        current_price: exitPrice,
        profit: pnl,
        closed_at: new Date(),
      },
    }),
    prisma.user.update({
      where: { id: position.user_id },
      data: {
        virtual_balance: {
          increment: totalCredit,
        },
      },
    }),
    // Create closing trade record
    prisma.trade.create({
      data: {
        user_id: position.user_id,
        position_id: positionId,
        direction: position.direction === 'BUY' ? 'SELL' : 'BUY',
        price: exitPrice,
        lot_size: position.lot_size,
      },
    }),
  ]);

  // Update leaderboard stats
  await updateLeaderboard(position.user_id, pnl);

  return { position: updatedPosition, pnl };
}

/**
 * Calculate floating P&L for an open position.
 */
export function updatePnL(
  entryPrice: number,
  currentPrice: number,
  lotSize: number,
  direction: 'BUY' | 'SELL'
): number {
  if (direction === 'BUY') {
    return (currentPrice - entryPrice) * lotSize * 100;
  } else {
    return (entryPrice - currentPrice) * lotSize * 100;
  }
}

/**
 * Get user's current virtual balance.
 */
export async function getUserBalance(userId: number): Promise<number> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { virtual_balance: true },
  });

  if (!user) {
    throw new Error('User not found');
  }

  return user.virtual_balance;
}

/**
 * Update leaderboard statistics for a user.
 */
async function updateLeaderboard(userId: number, pnl: number) {
  const isWin = pnl > 0;

  try {
    const existing = await prisma.leaderboard.findUnique({
      where: { user_id: userId },
    });

    if (existing) {
      const newTotalTrades = existing.total_trades + 1;
      const newWins = existing.wins + (isWin ? 1 : 0);
      const newLosses = existing.losses + (isWin ? 0 : 1);

      await prisma.leaderboard.update({
        where: { user_id: userId },
        data: {
          total_trades: newTotalTrades,
          wins: newWins,
          losses: newLosses,
          total_profit: existing.total_profit + pnl,
          winrate: (newWins / newTotalTrades) * 100,
          streak: isWin ? existing.streak + 1 : 0,
        },
      });
    } else {
      await prisma.leaderboard.create({
        data: {
          user_id: userId,
          total_trades: 1,
          wins: isWin ? 1 : 0,
          losses: isWin ? 0 : 1,
          total_profit: pnl,
          winrate: isWin ? 100 : 0,
          streak: isWin ? 1 : 0,
        },
      });
    }
  } catch {
    // Leaderboard update failure shouldn't break the trade
    console.error('Failed to update leaderboard');
  }
}
