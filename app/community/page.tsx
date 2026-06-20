'use client';
import { useState, useEffect, useRef } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

interface Message {
  id: number;
  content: string;
  created_at: string;
  user: { name: string; subscription: string };
}

const ROOMS = [
  { id: 1, name: 'General', tier: 'FREE' },
  { id: 2, name: 'XAUUSD Signals', tier: 'PRO' },
  { id: 3, name: 'Education', tier: 'FREE' },
  { id: 4, name: 'VIP Lounge', tier: 'VIP' },
];

export default function CommunityPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [activeRoom, setActiveRoom] = useState(1);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!session) router.push('/auth/signin');
  }, [session, router]);

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, [activeRoom]);

  async function fetchMessages() {
    try {
      const res = await fetch(`/api/community/messages?room_id=${activeRoom}`);
      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages || []);
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }
    } catch {}
  }

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setLoading(true);

    try {
      const res = await fetch('/api/community/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ room_id: activeRoom, content: newMessage }),
      });
      if (res.ok) {
        setNewMessage('');
        await fetchMessages();
      }
    } catch {}
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Sidebar - Room List */}
      <div className="w-64 bg-[#141414] border-r border-[#2a2a2a] p-4">
        <h2 className="text-lg font-bold text-white mb-4">💬 Chat Rooms</h2>
        <div className="space-y-2">
          {ROOMS.map((room) => (
            <button
              key={room.id}
              onClick={() => setActiveRoom(room.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                activeRoom === room.id
                  ? 'bg-green-500/20 border border-green-500/30 text-green-400'
                  : 'bg-[#1a1a1a] text-zinc-400 hover:text-white border border-transparent'
              }`}
            >
              <div className="font-medium">{room.name}</div>
              <div className="text-xs text-zinc-500 mt-1">
                {room.tier === 'FREE' ? '🟢 Free' : room.tier === 'PRO' ? '🔵 Pro' : '👑 VIP'}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="h-16 border-b border-[#2a2a2a] flex items-center px-6">
          <h1 className="text-xl font-bold text-white">
            {ROOMS.find((r) => r.id === activeRoom)?.name}
          </h1>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 text-sm font-bold">
                {msg.user.name?.[0]?.toUpperCase() || '?'}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-white">{msg.user.name}</span>
                  <span className="text-xs text-zinc-500">
                    {new Date(msg.created_at).toLocaleTimeString()}
                  </span>
                  {msg.user.subscription !== 'FREE' && (
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      msg.user.subscription === 'VIP' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {msg.user.subscription}
                    </span>
                  )}
                </div>
                <p className="text-zinc-300 mt-1">{msg.content}</p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={sendMessage} className="border-t border-[#2a2a2a] p-4 flex gap-3">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 px-4 py-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-white focus:outline-none focus:border-green-500 transition"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition disabled:opacity-50"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
