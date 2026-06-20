import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';

export default async function DashboardPage() {
  const session = await getServerSession();
  if (!session?.user?.email) {
    redirect('/api/auth/signin');
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      positions: {
        where: { status: 'CLOSED' },
        orderBy: { closed_at: 'desc' },
        take: 10,
      },
      leaderboard: true,
    },
  });

  if (!user) {
    redirect('/api/auth/signin');
  }

  const totalTrades = user.leaderboard?.total_trades ?? 0;
  const wins = user.leaderboard?.wins ?? 0;
  const losses = user.leaderboard?.losses ?? 0;
  const winrate = user.leaderboard?.winrate ?? 0;
  const totalProfit = user.leaderboard?.total_profit ?? 0;
  const streak = user.leaderboard?.streak ?? 0;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Header */}
      <header className="border-b border-[#2a2a2a] bg-[#111111] px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#2962ff] flex items-center justify-center">
              <span className="text-sm font-bold">TP</span>
            </div>
            <h1 className="text-lg font-semibold">Trading Platform</h1>
          </div>
          <nav className="flex items-center gap-4">
            <a
              href="/dashboard"
              className="text-sm text-white font-medium border-b-2 border-[#2962ff] pb-0.5"
            >
              Dashboard
            </a>
            <a
              href="/trade"
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Trade
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold">
            Welcome back, {user.name || user.email}
          </h2>
          <p className="text-gray-400 mt-1">Here&apos;s your trading overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Balance Card */}
          <div className="bg-[#1a1a1a] rounded-xl p-5 border border-[#2a2a2a]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">Balance</span>
              <span className="text-xs bg-emerald-900/30 text-emerald-400 px-2 py-0.5 rounded">Virtual</span>
            </div>
            <div className="text-2xl font-bold text-white">
              ${user.virtual_balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
            <div className="flex items-center justify-between mt-2">
              <div className={`text-xs ${totalProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {totalProfit >= 0 ? '↑' : '↓'} ${Math.abs(totalProfit).toFixed(2)} total P&L
              </div>
              <a
                href="/topup"
                className="text-xs bg-[#2962ff] hover:bg-[#2962ff]/90 text-white px-3 py-1 rounded transition-colors"
              >
                + Top Up
              </a>
            </div>
          </div>

          {/* Total Trades */}
          <div className="bg-[#1a1a1a] rounded-xl p-5 border border-[#2a2a2a]">
            <div className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-3">Total Trades</div>
            <div className="text-2xl font-bold text-white">{totalTrades}</div>
            <div className="text-xs mt-2 text-gray-500">
              Current streak: {streak} 🔥
            </div>
          </div>

          {/* Wins */}
          <div className="bg-[#1a1a1a] rounded-xl p-5 border border-[#2a2a2a]">
            <div className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-3">Wins / Losses</div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-green-400">{wins}</span>
              <span className="text-gray-500">/</span>
              <span className="text-2xl font-bold text-red-400">{losses}</span>
            </div>
            <div className="text-xs mt-2 text-gray-500">Closed positions</div>
          </div>

          {/* Win Rate */}
          <div className="bg-[#1a1a1a] rounded-xl p-5 border border-[#2a2a2a]">
            <div className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-3">Win Rate</div>
            <div className="text-2xl font-bold text-white">
              {winrate.toFixed(1)}%
            </div>
            {/* Progress bar */}
            <div className="mt-3 h-2 bg-[#2a2a2a] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#2962ff] rounded-full transition-all"
                style={{ width: `${Math.min(winrate, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Recent Trades */}
        <div className="bg-[#1a1a1a] rounded-xl border border-[#2a2a2a] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#2a2a2a]">
            <h3 className="text-sm font-semibold">Recent Trades</h3>
          </div>

          {user.positions.length === 0 ? (
            <div className="px-5 py-12 text-center">
              <div className="text-gray-500 text-sm">No closed trades yet</div>
              <a
                href="/trade"
                className="inline-block mt-3 text-sm text-[#2962ff] hover:underline"
              >
                Start trading →
              </a>
            </div>
          ) : (
            <div className="divide-y divide-[#2a2a2a]">
              {user.positions.map((position) => (
                <div
                  key={position.id}
                  className="px-5 py-3 flex items-center justify-between hover:bg-[#111111] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-white">
                      {position.symbol}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        position.direction === 'BUY'
                          ? 'bg-emerald-900/40 text-emerald-400'
                          : 'bg-red-900/40 text-red-400'
                      }`}
                    >
                      {position.direction}
                    </span>
                    <span className="text-xs text-gray-400">
                      {position.lot_size} lot @ ${position.entry_price.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span
                      className={`text-sm font-semibold ${
                        position.profit >= 0 ? 'text-green-400' : 'text-red-400'
                      }`}
                    >
                      {position.profit >= 0 ? '+' : ''}${position.profit.toFixed(2)}
                    </span>
                    {position.closed_at && (
                      <div className="text-[10px] text-gray-500 mt-0.5">
                        {new Date(position.closed_at).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
