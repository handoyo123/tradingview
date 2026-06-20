'use client';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-[#141414] border-b border-[#2a2a2a] px-6 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">📈</span>
          <span className="text-xl font-bold text-white">ScalpPro</span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-6">
          {session && (
            <>
              <Link href="/dashboard" className="text-zinc-400 hover:text-white transition text-sm">
                Dashboard
              </Link>
              <Link href="/trade" className="text-zinc-400 hover:text-white transition text-sm">
                Trade
              </Link>
              <Link href="/leaderboard" className="text-zinc-400 hover:text-white transition text-sm">
                Leaderboard
              </Link>
              <Link href="/community" className="text-zinc-400 hover:text-white transition text-sm">
                Community
              </Link>
              <Link 
                href="/topup" 
                className="px-4 py-2 text-sm bg-[#2962ff] hover:bg-[#2962ff]/90 text-white rounded-lg transition font-medium"
              >
                💰 Top Up
              </Link>
            </>
          )}
        </div>

        {/* Auth */}
        <div className="flex items-center gap-4">
          {session ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-zinc-400">
                Hi, <span className="text-white">{session.user?.name}</span>
              </span>
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="px-4 py-2 text-sm text-zinc-400 hover:text-white border border-[#2a2a2a] rounded-lg transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/auth/signin"
                className="px-4 py-2 text-sm text-zinc-400 hover:text-white transition"
              >
                Sign In
              </Link>
              <Link
                href="/auth/signup"
                className="px-4 py-2 text-sm bg-green-500 hover:bg-green-600 text-white rounded-lg transition"
              >
                Sign Up Free
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
