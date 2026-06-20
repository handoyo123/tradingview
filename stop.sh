#!/bin/bash
# ScalpPro Trading Platform - Stop Script (WSL Native)
# Location: ~/trading_platform/stop.sh

echo "🛑 Stopping ScalpPro Trading Platform..."

# Kill all next dev processes
pkill -f "next dev" 2>/dev/null && echo "✅ Stopped Next.js dev server" || echo "ℹ️  No server running"
pkill -f "next-server" 2>/dev/null && echo "✅ Stopped next-server" || echo "ℹ️  No next-server running"

sleep 2

# Verify port 3000 is free
if ss -tlnp 2>/dev/null | grep -q ":3000"; then
  echo "⚠️  Port 3000 still in use, force killing..."
  fuser -k 3000/tcp 2>/dev/null || true
  sleep 1
fi

echo "✅ All stopped. Port 3000 is now free."
