import TradingViewChart from '@/components/TradingViewChart';
import TradePanel from '@/components/TradePanel';
import PositionList from '@/components/PositionList';

export default function TradePage() {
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
              className="text-sm text-gray-400 hover:text-white transition-colors"
            >
              Dashboard
            </a>
            <a
              href="/trade"
              className="text-sm text-white font-medium border-b-2 border-[#2962ff] pb-0.5"
            >
              Trade
            </a>
          </nav>
        </div>
      </header>

      {/* Main Layout - 3 column */}
      <main className="h-[calc(100vh-57px)] p-3 grid grid-cols-[1fr_300px_300px] gap-3">
        {/* Chart - 60% */}
        <div className="min-h-0">
          <TradingViewChart />
        </div>

        {/* Trade Panel - 20% */}
        <div className="min-h-0">
          <TradePanel />
        </div>

        {/* Positions - 20% */}
        <div className="min-h-0">
          <PositionList />
        </div>
      </main>
    </div>
  );
}
