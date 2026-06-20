'use client';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function AdminPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [users, setUsers] = useState<any[]>([]);
  const [stats, setStats] = useState({ totalUsers: 0, totalTrades: 0, activeTrades: 0, totalRevenue: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session || (session.user as any)?.role !== 'ADMIN') {
      router.push('/dashboard');
      return;
    }
    fetchAdminData();
  }, [session, router]);

  async function fetchAdminData() {
    try {
      const [usersRes, statsRes] = await Promise.all([
        fetch('/api/admin/users'),
        fetch('/api/admin/stats'),
      ]);
      if (usersRes.ok) {
        const data = await usersRes.json();
        setUsers(data.users || []);
      }
      if (statsRes.ok) {
        const data = await statsRes.json();
        setStats(data.stats || stats);
      }
    } catch {}
    setLoading(false);
  }

  async function toggleUserRole(userId: number, currentRole: string) {
    const newRole = currentRole === 'ADMIN' ? 'USER' : 'ADMIN';
    await fetch('/api/admin/users', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, role: newRole }),
    });
    fetchAdminData();
  }

  async function changeSubscription(userId: number, tier: string) {
    await fetch('/api/admin/users', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, subscription: tier }),
    });
    fetchAdminData();
  }

  if (loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-zinc-400">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-6">👑 Admin Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="p-5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl">
            <div className="text-sm text-zinc-400">Total Users</div>
            <div className="text-3xl font-bold text-white mt-1">{stats.totalUsers}</div>
          </div>
          <div className="p-5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl">
            <div className="text-sm text-zinc-400">Total Trades</div>
            <div className="text-3xl font-bold text-green-400 mt-1">{stats.totalTrades}</div>
          </div>
          <div className="p-5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl">
            <div className="text-sm text-zinc-400">Active Positions</div>
            <div className="text-3xl font-bold text-yellow-400 mt-1">{stats.activeTrades}</div>
          </div>
          <div className="p-5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl">
            <div className="text-sm text-zinc-400">Revenue</div>
            <div className="text-3xl font-bold text-purple-400 mt-1">${stats.totalRevenue.toFixed(2)}</div>
          </div>
        </div>

        {/* User Table */}
        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl overflow-hidden">
          <div className="px-6 py-4 bg-[#141414] border-b border-[#2a2a2a]">
            <h2 className="text-lg font-bold text-white">User Management</h2>
          </div>
          <table className="w-full">
            <thead>
              <tr className="text-zinc-400 text-sm border-b border-[#2a2a2a]">
                <th className="text-left px-6 py-3">Name</th>
                <th className="text-left px-6 py-3">Email</th>
                <th className="text-left px-6 py-3">Role</th>
                <th className="text-left px-6 py-3">Plan</th>
                <th className="text-right px-6 py-3">Balance</th>
                <th className="text-center px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-[#2a2a2a]/50 hover:bg-[#141414]">
                  <td className="px-6 py-3 text-white">{user.name}</td>
                  <td className="px-6 py-3 text-zinc-400 text-sm">{user.email}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2 py-1 rounded text-xs ${user.role === 'ADMIN' ? 'bg-purple-500/20 text-purple-400' : 'bg-zinc-500/20 text-zinc-400'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <select
                      value={user.subscription}
                      onChange={(e) => changeSubscription(user.id, e.target.value)}
                      className="bg-[#0a0a0a] border border-[#2a2a2a] rounded px-2 py-1 text-sm text-white"
                    >
                      <option value="FREE">Free</option>
                      <option value="PRO">Pro</option>
                      <option value="VIP">VIP</option>
                    </select>
                  </td>
                  <td className="px-6 py-3 text-right text-green-400">${user.virtual_balance?.toFixed(2)}</td>
                  <td className="px-6 py-3 text-center">
                    <button
                      onClick={() => toggleUserRole(user.id, user.role)}
                      className="px-3 py-1 text-xs border border-[#2a2a2a] rounded text-zinc-400 hover:text-white transition"
                    >
                      {user.role === 'ADMIN' ? 'Demote' : 'Promote'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
