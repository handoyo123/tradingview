'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

// Payment destination accounts
const PAYMENT_ACCOUNTS = {
  BCA: { bank: 'BCA', name: 'Miftada Handoyo Yanuar', number: '0115339813' },
  GOPAY: { provider: 'GoPay', name: 'Miftada Handoyo Yanuar', number: '081333260292' },
  DANA: { provider: 'Dana', name: 'Miftada Handoyo Yanuar', number: '081333260292' },
  OVO: { provider: 'OVO', name: 'Miftada Handoyo Yanuar', number: '081333260292' },
};

type Step = 'select' | 'payment' | 'success';

export default function TopUpPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [amount, setAmount] = useState<string>('1000');
  const [paymentMethod, setPaymentMethod] = useState<string>('BCA');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<Step>('select');
  const [copied, setCopied] = useState(false);
  const [transactionId, setTransactionId] = useState('');

  const quickAmounts = [100, 500, 1000, 5000, 10000];

  const handleConfirmPayment = async () => {
    const numAmount = Number(amount);
    if (numAmount < 10 || numAmount > 100000) {
      setError('Amount must be between $10 and $100,000');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/topup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: numAmount, paymentMethod }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Top-up failed');
      }

      setStep('success');
      setTimeout(() => {
        router.push('/dashboard');
        router.refresh();
      }, 3000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleProceedToPayment = () => {
    const numAmount = Number(amount);
    if (numAmount < 10 || numAmount > 100000) {
      setError('Amount must be between $10 and $100,000');
      return;
    }
    const txId = `TX-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    setTransactionId(txId);
    setStep('payment');
    setError('');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getAccount = () => {
    switch (paymentMethod) {
      case 'BCA': return PAYMENT_ACCOUNTS.BCA;
      case 'GOPAY': return PAYMENT_ACCOUNTS.GOPAY;
      case 'DANA': return PAYMENT_ACCOUNTS.DANA;
      case 'OVO': return PAYMENT_ACCOUNTS.OVO;
      default: return PAYMENT_ACCOUNTS.BCA;
    }
  };

  if (!session) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Please login first</h1>
          <a href="/auth/signin" className="text-[#2962ff] hover:underline">Go to Login</a>
        </div>
      </div>
    );
  }

  // ===== STEP 3: SUCCESS =====
  if (step === 'success') {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-5xl">✅</span>
          </div>
          <h1 className="text-3xl font-bold mb-3">Payment Successful!</h1>
          <p className="text-gray-400 mb-2">
            Your balance has been credited with <span className="text-green-400 font-bold">${Number(amount).toLocaleString()}</span>
          </p>
          <p className="text-xs text-gray-500 mb-6">Transaction: {transactionId}</p>
          <div className="animate-pulse text-sm text-gray-400">Redirecting to dashboard...</div>
        </div>
      </div>
    );
  }

  // ===== STEP 2: PAYMENT INSTRUCTIONS =====
  if (step === 'payment') {
    const account = getAccount();
    const isBank = paymentMethod === 'BCA';

    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white">
        <header className="border-b border-[#2a2a2a] bg-[#111111] px-6 py-3">
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#2962ff] flex items-center justify-center">
                <span className="text-sm font-bold">TP</span>
              </div>
              <h1 className="text-lg font-semibold">Complete Payment</h1>
            </div>
            <button onClick={() => setStep('select')} className="text-sm text-gray-400 hover:text-white">
              ← Back
            </button>
          </div>
        </header>

        <main className="max-w-2xl mx-auto px-6 py-8">
          {/* Amount Banner */}
          <div className="mb-6 p-6 bg-gradient-to-r from-[#1a1a1a] to-[#1a2a1a] rounded-xl border border-green-500/20">
            <div className="text-xs text-gray-400 mb-1">Amount to Pay</div>
            <div className="text-4xl font-bold text-green-400">${Number(amount).toLocaleString()}</div>
            <div className="text-xs text-gray-500 mt-2 font-mono">ID: {transactionId}</div>
          </div>

          {/* Payment Destination */}
          <div className="bg-[#1a1a1a] rounded-xl border border-[#2a2a2a] p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <span>{isBank ? '🏦' : '📱'}</span>
              {isBank ? 'Transfer ke Rekening BCA' : `Transfer ke ${account.provider}`}
            </h3>

            <div className="p-5 bg-[#111111] rounded-lg border border-[#2a2a2a] mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-gray-400">{isBank ? 'No. Rekening' : 'No. Handphone'}</span>
                <button
                  onClick={() => copyToClipboard(account.number)}
                  className={`text-xs px-3 py-1.5 rounded transition-all ${
                    copied
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-[#2962ff] hover:bg-[#2962ff]/80 text-white'
                  }`}
                >
                  {copied ? '✓ Copied!' : '📋 Copy'}
                </button>
              </div>
              <div className="text-2xl font-bold font-mono tracking-wider mb-3">
                {isBank
                  ? account.number.replace(/(\d{4})(\d{4})(\d{2})/, '$1 $2 $3')
                  : account.number.replace(/(\d{4})(\d{4})(\d{4})/, '$1-$2-$3')
                }
              </div>
              <div className="text-sm text-gray-300">
                <span className="text-gray-500">a.n.</span> {account.name}
              </div>
              {isBank && (
                <div className="text-sm text-gray-300 mt-1">
                  <span className="text-gray-500">Bank:</span> BCA (Bank Central Asia)
                </div>
              )}
            </div>

            {/* Transfer Instructions */}
            <div className="p-4 bg-blue-900/10 border border-blue-500/20 rounded-lg">
              <div className="text-sm font-medium mb-3 flex items-center gap-2">
                <span>📋</span> Cara Transfer:
              </div>

              {isBank ? (
                <ol className="text-xs text-gray-300 space-y-2 list-decimal list-inside">
                  <li>Buka <strong>m-Banking BCA</strong> / ATM / KlikBCA</li>
                  <li>Pilih menu <strong>Transfer</strong> → <strong>Transfer ke BCA</strong></li>
                  <li>Masukkan no. rekening: <strong className="text-white font-mono">{account.number}</strong></li>
                  <li>Masukkan nominal: <strong className="text-green-400">${Number(amount).toLocaleString()}</strong> (sesuai persis)</li>
                  <li>Verifikasi nama penerima: <strong className="text-white">{account.name}</strong></li>
                  <li>Masukkan PIN dan konfirmasi</li>
                  <li>Setelah berhasil, klik tombol <strong className="text-[#2962ff]">"Saya Sudah Transfer"</strong> di bawah</li>
                </ol>
              ) : (
                <ol className="text-xs text-gray-300 space-y-2 list-decimal list-inside">
                  <li>Buka aplikasi <strong>{account.provider}</strong></li>
                  <li>Pilih menu <strong>Transfer</strong> / <strong>Kirim</strong></li>
                  <li>Masukkan nomor: <strong className="text-white font-mono">{account.number}</strong></li>
                  <li>Masukkan nominal: <strong className="text-green-400">${Number(amount).toLocaleString()}</strong></li>
                  <li>Verifikasi nama penerima: <strong className="text-white">{account.name}</strong></li>
                  <li>Masukkan PIN dan konfirmasi</li>
                  <li>Setelah berhasil, klik tombol <strong className="text-[#2962ff]">"Saya Sudah Transfer"</strong> di bawah</li>
                </ol>
              )}
            </div>
          </div>

          {/* Important Note */}
          <div className="mb-6 p-4 bg-yellow-900/10 border border-yellow-500/30 rounded-lg">
            <div className="flex gap-3">
              <span className="text-xl">⚠️</span>
              <div className="text-xs text-gray-300">
                <p className="font-medium text-yellow-400 mb-1">Penting!</p>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Transfer <strong>sesuai nominal</strong> yang tertera</li>
                  <li>Gunakan rekening atas nama yang sama</li>
                  <li>Simpan bukti transfer sebagai referensi</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 p-4 bg-red-900/20 border border-red-500 rounded-lg text-red-400 text-sm">
              ❌ {error}
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={handleConfirmPayment}
              disabled={loading}
              className="w-full py-4 bg-[#2962ff] hover:bg-[#1e88e5] disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-bold text-lg transition-all shadow-lg shadow-[#2962ff]/20"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></span>
                  Verifying...
                </span>
              ) : (
                '✓ Saya Sudah Transfer'
              )}
            </button>

            <button
              onClick={() => setStep('select')}
              className="w-full py-3 bg-transparent border border-[#2a2a2a] hover:border-red-500/50 hover:text-red-400 rounded-lg text-gray-400 text-sm transition-all"
            >
              Batalkan
            </button>
          </div>
        </main>
      </div>
    );
  }

  // ===== STEP 1: SELECT AMOUNT & METHOD =====
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <header className="border-b border-[#2a2a2a] bg-[#111111] px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#2962ff] flex items-center justify-center">
              <span className="text-sm font-bold">TP</span>
            </div>
            <h1 className="text-lg font-semibold">Top Up Balance</h1>
          </div>
          <nav className="flex items-center gap-4">
            <a href="/dashboard" className="text-sm text-gray-400 hover:text-white transition-colors">Dashboard</a>
            <a href="/trade" className="text-sm text-gray-400 hover:text-white transition-colors">Trade</a>
          </nav>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12">
        <div className="bg-[#1a1a1a] rounded-xl border border-[#2a2a2a] p-8">
          <h2 className="text-2xl font-bold mb-6">Add Funds</h2>

          {/* Amount Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-300 mb-3">Pilih Nominal</label>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {quickAmounts.map((amt) => (
                <button
                  key={amt}
                  onClick={() => setAmount(amt.toString())}
                  className={`py-3 px-4 rounded-lg border-2 transition-all ${
                    amount === amt.toString()
                      ? 'border-[#2962ff] bg-[#2962ff]/10 text-white'
                      : 'border-[#2a2a2a] bg-[#111111] text-gray-300 hover:border-[#2962ff]/50'
                  }`}
                >
                  <div className="text-lg font-bold">${amt.toLocaleString()}</div>
                </button>
              ))}
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-2">Atau masukkan nominal lain:</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                <input
                  type="text"
                  inputMode="numeric"
                  value={amount}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
                    setAmount(val || '0');
                  }}
                  className="w-full bg-[#111111] border border-[#2a2a2a] rounded-lg pl-8 pr-4 py-3 text-white focus:outline-none focus:border-[#2962ff]"
                />
              </div>
              <div className="text-xs text-gray-500 mt-1">Min: $10, Max: $100,000</div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-300 mb-3">Metode Pembayaran</label>
            <div className="space-y-3">
              <label className={`flex items-center gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                paymentMethod === 'BCA' ? 'border-[#2962ff] bg-[#2962ff]/10' : 'border-[#2a2a2a] bg-[#111111] hover:border-[#2962ff]/50'
              }`}>
                <input type="radio" name="payment" value="BCA" checked={paymentMethod === 'BCA'} onChange={(e) => setPaymentMethod(e.target.value)} className="w-4 h-4" />
                <div className="flex-1">
                  <div className="font-medium">Transfer BCA</div>
                  <div className="text-xs text-gray-400">a.n. Miftada Handoyo Yanuar • 0115339813</div>
                </div>
                <span className="text-2xl">🏦</span>
              </label>

              <label className={`flex items-center gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                paymentMethod === 'GOPAY' ? 'border-[#2962ff] bg-[#2962ff]/10' : 'border-[#2a2a2a] bg-[#111111] hover:border-[#2962ff]/50'
              }`}>
                <input type="radio" name="payment" value="GOPAY" checked={paymentMethod === 'GOPAY'} onChange={(e) => setPaymentMethod(e.target.value)} className="w-4 h-4" />
                <div className="flex-1">
                  <div className="font-medium">GoPay</div>
                  <div className="text-xs text-gray-400">a.n. Miftada Handoyo Yanuar • 081333260292</div>
                </div>
                <span className="text-2xl">💚</span>
              </label>

              <label className={`flex items-center gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                paymentMethod === 'DANA' ? 'border-[#2962ff] bg-[#2962ff]/10' : 'border-[#2a2a2a] bg-[#111111] hover:border-[#2962ff]/50'
              }`}>
                <input type="radio" name="payment" value="DANA" checked={paymentMethod === 'DANA'} onChange={(e) => setPaymentMethod(e.target.value)} className="w-4 h-4" />
                <div className="flex-1">
                  <div className="font-medium">Dana</div>
                  <div className="text-xs text-gray-400">a.n. Miftada Handoyo Yanuar • 081333260292</div>
                </div>
                <span className="text-2xl">💙</span>
              </label>

              <label className={`flex items-center gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                paymentMethod === 'OVO' ? 'border-[#2962ff] bg-[#2962ff]/10' : 'border-[#2a2a2a] bg-[#111111] hover:border-[#2962ff]/50'
              }`}>
                <input type="radio" name="payment" value="OVO" checked={paymentMethod === 'OVO'} onChange={(e) => setPaymentMethod(e.target.value)} className="w-4 h-4" />
                <div className="flex-1">
                  <div className="font-medium">OVO</div>
                  <div className="text-xs text-gray-400">a.n. Miftada Handoyo Yanuar • 081333260292</div>
                </div>
                <span className="text-2xl">💜</span>
              </label>
            </div>
          </div>

          {/* Summary */}
          <div className="mb-6 p-4 bg-[#111111] rounded-lg border border-[#2a2a2a]">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400">Nominal:</span>
              <span className="text-xl font-bold text-white">${Number(amount || 0).toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400">Admin Fee:</span>
              <span className="text-sm text-green-400">FREE</span>
            </div>
            <div className="border-t border-[#2a2a2a] my-3"></div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300 font-medium">Total Bayar:</span>
              <span className="text-2xl font-bold text-green-400">${Number(amount || 0).toLocaleString()}</span>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 p-4 bg-red-900/20 border border-red-500 rounded-lg text-red-400 text-sm">
              ❌ {error}
            </div>
          )}

          {/* Submit */}
          <button
            onClick={handleProceedToPayment}
            className="w-full py-4 bg-[#2962ff] hover:bg-[#1e88e5] rounded-lg font-bold text-lg transition-all shadow-lg shadow-[#2962ff]/20"
          >
            Lanjut ke Pembayaran →
          </button>

          {/* Info */}
          <div className="mt-6 p-4 bg-blue-900/10 border border-blue-500/20 rounded-lg">
            <div className="flex gap-3">
              <span className="text-xl">ℹ️</span>
              <div className="text-xs text-gray-300">
                <p className="font-medium mb-1">Demo Mode</p>
                <p>Ini platform simulasi. Balance virtual, bukan uang real. Setelah klik "Saya Sudah Transfer", balance langsung bertambah.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
