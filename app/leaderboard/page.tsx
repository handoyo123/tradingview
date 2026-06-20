'use client';
import { useState, useEffect } from 'react';

interface LeaderEntry {
  id: number;
  total_trades: number;
  wins: number;
  losses: number;
  total_profit: number;
  winrate: number;
  streak: number;
  user: { name: string; email: string; subscription: string };
}

export default function LeaderboardPage() {
  const [leaders, setLeaders] = useState<LeaderEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
    const interval = setInterval(fetchLeaderboard, 10000);
    return () => clearInterval(interval);
  }, []);

  async function fetchLeaderboard() {
    try {
      const res = await fetch('/api/leaderboard');
      if (res.ok) {
        const data = await res.json();
        setLeaders(data.leaderboard || []);
      }
    } catch {}
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">🏆 Leaderboard</h1>
          <p className="text-zinc-400 mt-2">Top traders ranked by total profit</p>
        </div>

        {loading ? (
          <div className="text-center text-zinc-400 py-20">Loading...</div>
        ) : leaders.length === 0 ? (
          <div className="text-center text-zinc-400 py-20">No trades yet. Be the first!</div>
        ) : (
          <div className="bg-[#1a1a1a] rounded-2xl border border-[#2a2a2a] overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-7 gap-4 px-6 py-4 bg-[#141414] text-zinc-400 text-sm font-medium">
              <div>Rank</div>
              <div className="col-span-2">Trader</div>
              <div className="text-right">Trades</div>
              <div className="text-right">Winrate</div>
              <div className="text-right">Profit</div>
              <div className="text-right">Streak</div>
            </div>

            {/* Rows */}
            {leaders.map((entry, idx) => (
              <div
                key={entry.id}
                className={`grid grid-cols-7 gap-4 px-6 py-4 border-t border-[#2a2a2a] items-center ${
                  idx < 3 ? 'bg-yellow-500/5' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  {idx === 0 && <span className="text-2xl">🥇</span>}
                  {idx === 1 && <span className="text-2xl">🥈</span>}
                  {idx === 2 && <span className="text-2xl">🥉</span>}
                  {idx > 2 && <span className="text-zinc-500 font-medium">#{idx + 1}</span>}
                </div>
                <div className="col-span-2">
                  <div className="font-medium text-white">{entry.user.name || 'Anonymous'}</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-zinc-500">{entry.user.email}</span>
                    {entry.user.subscription !== 'FREE' && (
                      <span className={`text-xs px-1.5 py-0.5 rounded ${
                        entry.user.subscription === 'VIP' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-blue-500/20 text-blue-400'
                      }`}>
                        {entry.user.subscription}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right text-zinc-300">{entry.total_trades}</div>
                <div className={`text-right font-medium ${entry.winrate >= 60 ? 'text-green-400' : entry.winrate >= 40 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {entry.winrate.toFixed(1)}%
                </div>
                <div className={`text-right font-bold ${entry.total_profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  ${entry.total_profit.toFixed(2)}
                </div>
                <div className="text-right">
                  {entry.streak > 0 && <span className="text-green-400">🔥 {entry.streak}</span>}
                  {entry.streak <= 0 && <span className="text-zinc-500">-</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
