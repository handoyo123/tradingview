#!/bin/bash
# ScalpPro Trading Platform - Start Script (WSL Native)
# Location: ~/trading_platform/start.sh

set -e
cd "$(dirname "$0")"

echo "🚀 Starting ScalpPro Trading Platform (WSL Native)..."
echo "📍 Location: $(pwd)"
echo "⏱️  Expected startup: 5-10 seconds (much faster than Windows mount)"
echo ""

# Check if already running
if lsof -i :3000 -sTCP:LISTEN >/dev/null 2>&1; then
  echo "⚠️  Port 3000 already in use. Stopping existing server..."
  pkill -f "next dev" 2>/dev/null || true
  sleep 2
fi

echo "✅ Starting Next.js dev server..."
echo "📖 Server will run at: http://localhost:3000"
echo "🛑 To stop: press Ctrl+C or run ~/trading_platform/stop.sh"
echo ""
echo "════════════════════════════════════════"
npm run dev
