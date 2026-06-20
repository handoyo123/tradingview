'use client';

import { useEffect, useRef, useState } from 'react';

const TIMEFRAMES = [
  { label: '1m', value: '1' },
  { label: '5m', value: '5' },
  { label: '15m', value: '15' },
  { label: '1H', value: '60' },
  { label: '4H', value: '240' },
  { label: '1D', value: 'D' },
] as const;

export default function TradingViewChart() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [timeframe, setTimeframe] = useState('60');

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear previous widget
    containerRef.current.innerHTML = '';

    const widgetDiv = document.createElement('div');
    widgetDiv.className = 'tradingview-widget-container__widget';
    widgetDiv.style.height = '100%';
    widgetDiv.style.width = '100%';
    containerRef.current.appendChild(widgetDiv);

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol: 'OANDA:XAUUSD',
      interval: timeframe,
      timezone: 'Etc/UTC',
      theme: 'dark',
      style: '1',
      locale: 'en',
      allow_symbol_change: false,
      backgroundColor: 'rgba(10, 10, 10, 1)',
      gridColor: 'rgba(42, 42, 42, 0.5)',
      hide_top_toolbar: false,
      hide_legend: false,
      save_image: false,
      calendar: false,
      hide_volume: false,
    });

    containerRef.current.appendChild(script);
  }, [timeframe]);

  return (
    <div className="flex flex-col h-full bg-[#0a0a0a] rounded-lg border border-[#2a2a2a] overflow-hidden">
      {/* Timeframe Selector */}
      <div className="flex items-center gap-1 px-3 py-2 border-b border-[#2a2a2a] bg-[#111111]">
        <span className="text-xs text-gray-400 mr-2 font-medium">XAUUSD</span>
        {TIMEFRAMES.map((tf) => (
          <button
            key={tf.value}
            onClick={() => setTimeframe(tf.value)}
            className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
              timeframe === tf.value
                ? 'bg-[#2962ff] text-white'
                : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'
            }`}
          >
            {tf.label}
          </button>
        ))}
      </div>

      {/* Chart Container with overlay to cover branding */}
      <div className="flex-1 min-h-0 relative">
        <div
          ref={containerRef}
          className="tradingview-widget-container"
          style={{ height: '100%', width: '100%' }}
        />
        {/* Overlay - cover bottom-right branding */}
        <div className="absolute bottom-0 right-0 bg-[#0a0a0a] px-2 py-1 text-[10px] text-gray-600 pointer-events-none z-10" style={{ minWidth: 120, minHeight: 28 }}>
        </div>
        {/* Overlay - cover bottom-left "Powered by" */}
        <div className="absolute bottom-0 left-0 bg-[#0a0a0a] pointer-events-none z-10" style={{ width: 200, height: 28 }}>
        </div>
      </div>
    </div>
  );
}
