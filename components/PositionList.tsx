'use client';

import { useEffect, useState, useCallback } from 'react';

interface Position {
  id: number;
  symbol: string;
  direction: 'BUY' | 'SELL';
  entry_price: number;
  current_price: number;
  lot_size: number;
  profit: number;
  status: string;
  opened_at: string;
}

interface PositionListProps {
  refreshKey?: number;
}

export default function PositionList({ refreshKey }: PositionListProps) {
  const [positions, setPositions] = useState<Position[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPositions = useCallback(async () => {
    try {
      const res = await fetch('/api/positions');
      if (res.ok) {
        const data = await res.json();
        setPositions(data.positions || []);
      }
    } catch {
      // Silent fail - keep existing data
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Poll every 3 seconds
  useEffect(() => {
    fetchPositions();
    const interval = setInterval(fetchPositions, 3000);
    return () => clearInterval(interval);
  }, [fetchPositions, refreshKey]);

  async function closePosition(positionId: number) {
    try {
      const position = positions.find((p) => p.id === positionId);
      if (!position) return;

      const res = await fetch('/api/trade', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          positionId,
          exitPrice: position.current_price,
        }),
      });

      if (res.ok) {
        await fetchPositions();
      }
    } catch {
      // Handle error silently
    }
  }

  function calculatePnL(position: Position): number {
    const priceDiff = position.current_price - position.entry_price;
    if (position.direction === 'BUY') {
      return priceDiff * position.lot_size * 100;
    } else {
      return -priceDiff * position.lot_size * 100;
    }
  }

  if (isLoading) {
    return (
      <div className="flex flex-col h-full bg-[#0a0a0a] rounded-lg border border-[#2a2a2a]">
        <div className="px-4 py-3 border-b border-[#2a2a2a] bg-[#111111]">
          <h2 className="text-sm font-semibold text-white">Open Positions</h2>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-gray-500 text-sm">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] rounded-lg border border-[#2a2a2a] overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#2a2a2a] bg-[#111111] flex items-center justify-between">
        <h2 className="text-sm font-semibold text-white">Open Positions</h2>
        <span className="text-xs text-gray-400 bg-[#1a1a1a] px-2 py-0.5 rounded">
          {positions.length}
        </span>
      </div>

      {/* Positions List */}
      <div className="flex-1 overflow-y-auto">
        {positions.length === 0 ? (
          <div className="flex-1 flex items-center justify-center h-full min-h-[200px]">
            <div className="text-center">
              <div className="text-gray-500 text-sm">No open positions</div>
              <div className="text-gray-600 text-xs mt-1">Place a trade to get started</div>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-[#2a2a2a]">
            {positions.map((position) => {
              const pnl = calculatePnL(position);
              const isProfit = pnl >= 0;

              return (
                <div
                  key={position.id}
                  className="p-3 hover:bg-[#111111] transition-colors"
                >
                  {/* Row 1: Symbol + Direction */}
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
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
                    </div>
                    <span className={`text-sm font-bold ${isProfit ? 'text-green-400' : 'text-red-400'}`}>
                      {isProfit ? '+' : ''}{pnl.toFixed(2)}
                    </span>
                  </div>

                  {/* Row 2: Prices */}
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
                    <div className="flex gap-3">
                      <span>Entry: ${position.entry_price.toFixed(2)}</span>
                      <span>Size: {position.lot_size}</span>
                    </div>
                  </div>

                  {/* Row 3: Close Button */}
                  <button
                    onClick={() => closePosition(position.id)}
                    className="w-full py-1.5 rounded text-xs font-medium bg-[#1a1a1a] border border-[#2a2a2a] text-gray-300 hover:bg-[#2a2a2a] hover:text-white transition-colors"
                  >
                    Close Position
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
