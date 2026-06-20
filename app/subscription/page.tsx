'use client';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

const PLANS = [
  {
    tier: 'FREE',
    name: 'Free',
    price: 0,
    color: 'border-[#2a2a2a]',
    features: ['$10K virtual balance', 'Real-time XAUUSD chart', 'Basic trading', 'General chat room'],
    disabled: ['Signal room', 'VIP lounge', 'Advanced analytics'],
  },
  {
    tier: 'PRO',
    name: 'Pro',
    price: 10,
    color: 'border-green-500/30',
    popular: true,
    features: ['Everything in Free', 'XAUUSD signal room', 'Education room', 'Advanced analytics'],
    disabled: ['VIP lounge'],
  },
  {
    tier: 'VIP',
    name: 'VIP',
    price: 50,
    color: 'border-yellow-500/30',
    features: ['Everything in Pro', 'VIP lounge access', 'Priority signals', '1-on-1 mentoring', 'EA V13d signals'],
    disabled: [],
  },
];

export default function SubscriptionPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState<string | null>(null);

  async function subscribe(tier: string) {
    if (!session) {
      router.push('/auth/signin');
      return;
    }
    setLoading(tier);
    try {
      const res = await fetch('/api/subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier }),
      });
      const data = await res.json();
      if (data.redirectUrl) {
        window.location.href = data.redirectUrl; // Midtrans payment page
      } else {
        router.push('/dashboard');
      }
    } catch {}
    setLoading(null);
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white">Choose Your Plan</h1>
          <p className="text-zinc-400 mt-2">Upgrade your trading experience</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map((plan) => (
            <div key={plan.tier} className={`p-6 bg-[#1a1a1a] border ${plan.color} rounded-2xl relative`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-green-500 text-white text-xs rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <div className="text-4xl font-bold text-white my-4">
                ${plan.price}
                {plan.price > 0 && <span className="text-lg text-zinc-400">/mo</span>}
              </div>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f, i) => (
                  <li key={i} className="text-zinc-300 text-sm">✅ {f}</li>
                ))}
                {plan.disabled.map((f, i) => (
                  <li key={i} className="text-zinc-600 text-sm">❌ {f}</li>
                ))}
              </ul>
              <button
                onClick={() => subscribe(plan.tier)}
                disabled={loading === plan.tier}
                className={`w-full py-3 rounded-lg font-semibold transition disabled:opacity-50 ${
                  plan.tier === 'FREE'
                    ? 'bg-[#2a2a2a] text-white hover:bg-[#3a3a3a]'
                    : plan.tier === 'PRO'
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-yellow-500 text-black hover:bg-yellow-600'
                }`}
              >
                {loading === plan.tier ? 'Processing...' : plan.price === 0 ? 'Current Plan' : 'Subscribe'}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-zinc-500 text-sm mt-8">
          Payment processed securely via Midtrans. Cancel anytime.
        </p>
      </div>
    </div>
  );
}
