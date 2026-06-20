'use client';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="inline-block px-4 py-1 bg-green-500/10 border border-green-500/30 rounded-full text-green-400 text-sm mb-6">
          🚀 Virtual Trading Platform - No Risk, All Learning
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          Master <span className="text-green-400">XAUUSD</span> Scalping
          <br />Without Risking Real Money
        </h1>
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-8">
          Practice trading gold with $10,000 virtual balance. Real-time charts, 
          community signals, and leaderboard competition.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/auth/signup"
            className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl text-lg transition"
          >
            Start Trading Free
          </Link>
          <Link
            href="/leaderboard"
            className="px-8 py-4 border border-[#2a2a2a] hover:border-green-500/50 text-white font-semibold rounded-xl text-lg transition"
          >
            View Leaderboard
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl card-glow">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-white mb-2">Real-Time Charts</h3>
            <p className="text-zinc-400">
              TradingView-powered charts with all timeframes. Analyze XAUUSD like a pro.
            </p>
          </div>
          <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl card-glow">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-bold text-white mb-2">Virtual Trading</h3>
            <p className="text-zinc-400">
              $10,000 virtual balance. Buy/Sell XAUUSD with realistic P&L calculation.
            </p>
          </div>
          <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl card-glow">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-xl font-bold text-white mb-2">Leaderboard</h3>
            <p className="text-zinc-400">
              Compete with other traders. Track wins, winrate, and profit streaks.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Simple Pricing</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl">
            <h3 className="text-lg font-bold text-white">Free</h3>
            <div className="text-4xl font-bold text-white my-4">$0</div>
            <ul className="space-y-2 text-zinc-400 text-sm">
              <li>✅ $10K virtual balance</li>
              <li>✅ Real-time XAUUSD chart</li>
              <li>✅ Basic trading</li>
              <li>✅ General chat room</li>
              <li>❌ Signal room</li>
              <li>❌ VIP lounge</li>
            </ul>
          </div>
          <div className="p-6 bg-[#1a1a1a] border border-green-500/30 rounded-2xl relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-green-500 text-white text-xs rounded-full">
              Popular
            </div>
            <h3 className="text-lg font-bold text-white">Pro</h3>
            <div className="text-4xl font-bold text-white my-4">$10<span className="text-lg text-zinc-400">/mo</span></div>
            <ul className="space-y-2 text-zinc-400 text-sm">
              <li>✅ Everything in Free</li>
              <li>✅ XAUUSD signal room</li>
              <li>✅ Education room</li>
              <li>✅ Advanced analytics</li>
              <li>❌ VIP lounge</li>
            </ul>
          </div>
          <div className="p-6 bg-[#1a1a1a] border border-yellow-500/30 rounded-2xl">
            <h3 className="text-lg font-bold text-yellow-400">VIP</h3>
            <div className="text-4xl font-bold text-white my-4">$50<span className="text-lg text-zinc-400">/mo</span></div>
            <ul className="space-y-2 text-zinc-400 text-sm">
              <li>✅ Everything in Pro</li>
              <li>✅ VIP lounge access</li>
              <li>✅ Priority signals</li>
              <li>✅ 1-on-1 mentoring</li>
              <li>✅ EA V13d signals</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2a2a2a] py-8 text-center text-zinc-500 text-sm">
        <p>© 2025 ScalpPro - Virtual Trading Platform. Not financial advice.</p>
      </footer>
    </div>
  );
}
