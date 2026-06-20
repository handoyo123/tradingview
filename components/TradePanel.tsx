'use client';

import { useState, useEffect } from 'react';

interface TradePanelProps {
  onTradeExecuted?: () => void;
}

export default function TradePanel({ onTradeExecuted }: TradePanelProps) {
  const [lotSize, setLotSize] = useState(0.01);
  const [balance, setBalance] = useState<number | null>(null);
  const [currentPrice, setCurrentPrice] = useState(2345.67);
  const [isExecuting, setIsExecuting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const LOT_SIZES = [0.01, 0.05, 0.1];

  // Fetch balance on mount
  useEffect(() => {
    fetchBalance();
  }, []);

  async function fetchBalance() {
    try {
      const res = await fetch('/api/positions');
      if (res.ok) {
        const data = await res.json();
        if (data.balance !== undefined) {
          setBalance(data.balance);
        }
      }
    } catch {
      // Use default balance
      setBalance(10000);
    }
  }

  async function executeTrade(direction: 'BUY' | 'SELL') {
    setIsExecuting(true);
    setError(null);

    try {
      const res = await fetch('/api/trade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          direction,
          lotSize,
          price: currentPrice,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Trade failed');
      }

      // Refresh balance after trade
      await fetchBalance();
      onTradeExecuted?.();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Trade execution failed';
      setError(message);
    } finally {
      setIsExecuting(false);
    }
  }

  const margin = lotSize * currentPrice * 0.01; // Simplified margin calculation

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] rounded-lg border border-[#2a2a2a] overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#2a2a2a] bg-[#111111]">
        <h2 className="text-sm font-semibold text-white">Trade XAUUSD</h2>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {/* Balance */}
        <div className="bg-[#1a1a1a] rounded-lg p-3 border border-[#2a2a2a]">
          <div className="text-xs text-gray-400 mb-1">Balance</div>
          <div className="text-lg font-bold text-white">
            ${balance !== null ? balance.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '—'}
          </div>
        </div>

        {/* Current Price */}
        <div className="bg-[#1a1a1a] rounded-lg p-3 border border-[#2a2a2a]">
          <div className="text-xs text-gray-400 mb-1">Current Price</div>
          <div className="text-2xl font-bold text-amber-400">
            ${currentPrice.toFixed(2)}
          </div>
          <div className="text-xs text-gray-500 mt-1">XAUUSD · Gold/USD</div>
        </div>

        {/* Lot Size */}
        <div>
          <label className="text-xs text-gray-400 mb-2 block font-medium">Lot Size</label>
          <div className="grid grid-cols-3 gap-2">
            {LOT_SIZES.map((size) => (
              <button
                key={size}
                onClick={() => setLotSize(size)}
                className={`py-2 rounded text-sm font-medium transition-colors ${
                  lotSize === size
                    ? 'bg-[#2962ff] text-white border border-[#2962ff]'
                    : 'bg-[#1a1a1a] text-gray-300 border border-[#2a2a2a] hover:border-[#3a3a3a]'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Margin Info */}
        <div className="flex justify-between text-xs text-gray-400 px-1">
          <span>Required Margin</span>
          <span className="text-gray-300">${margin.toFixed(2)}</span>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-900/20 border border-red-800 rounded p-2 text-xs text-red-400">
            {error}
          </div>
        )}

        {/* Trade Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={() => executeTrade('BUY')}
            disabled={isExecuting}
            className="py-3 rounded-lg font-bold text-white text-sm transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: '#10b981' }}
          >
            {isExecuting ? '...' : 'BUY'}
            <div className="text-xs font-normal opacity-80 mt-0.5">
              ${currentPrice.toFixed(2)}
            </div>
          </button>
          <button
            onClick={() => executeTrade('SELL')}
            disabled={isExecuting}
            className="py-3 rounded-lg font-bold text-white text-sm transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: '#ef4444' }}
          >
            {isExecuting ? '...' : 'SELL'}
            <div className="text-xs font-normal opacity-80 mt-0.5">
              ${currentPrice.toFixed(2)}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
