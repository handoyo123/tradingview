# 🚀 ScalpPro Trading Platform

**Professional XAUUSD Scalping Simulator with Virtual Trading**

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue)
![License](https://img.shields.io/badge/License-Custom-green)

---

## 📋 Overview

**ScalpPro** is a full-stack trading simulation platform designed for XAUUSD (Gold) scalping practice. Built with modern web technologies, it provides a realistic trading experience with virtual balance, real-time charts, and comprehensive analytics.

**Key Features:**
- 📊 **Real-time TradingView Charts** with XAUUSD data
- 💰 **Virtual Balance** ($10,000 starting balance)
- 📈 **Live Trading Engine** with P&L calculation
- 🏆 **Leaderboard System** for competitive trading
- 💬 **Community Chat** with multiple rooms
- 💳 **Top-up System** with multiple payment methods
- 👑 **Admin Dashboard** for user management
- 🔐 **Secure Authentication** with NextAuth.js

---

## 🎯 Features

### Trading
- ✅ Virtual balance management
- ✅ Open/close BUY/SELL positions
- ✅ Real-time P&L calculation
- ✅ Automatic position closing
- ✅ Trade history tracking
- ✅ Top-up balance (simulation)

### Community
- ✅ Public leaderboard (auto-stats)
- ✅ Chat rooms (General, XAUUSD, Strategy, Signals)
- ✅ User profiles
- ✅ Performance metrics

### Monetization
- ✅ Subscription tiers (Free/Pro/VIP)
- ✅ Feature gating
- ✅ Payment integration ready

### Admin
- ✅ User management
- ✅ Platform statistics
- ✅ Subscription oversight

---

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Database:** PostgreSQL + Prisma ORM
- **Auth:** NextAuth.js v4 (JWT)
- **Real-time:** Socket.io (ready)
- **Charts:** TradingView Widget

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- PostgreSQL 15+ running
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/[your-username]/scalppro-trading-platform.git
cd scalppro-trading-platform

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env
# Edit .env with your database credentials

# Generate Prisma client
npx prisma generate

# Push database schema
npx prisma db push

# Seed demo data (optional)
npm run db:seed

# Start development server
npm run dev
```

### Windows Users (WSL)

For **super fast** development (10-16x faster than Windows mount):

```bash
# Move project to WSL native filesystem
cp -r /mnt/d/scalppro-trading-platform ~/scalppro-trading-platform
cd ~/scalppro-trading-platform
npm install
./start.sh
```

Or use the provided BAT files on Desktop:
- **Start:** Double-click `ScalpPro-Start.bat`
- **Stop:** Double-click `ScalpPro-Stop.bat`

---

## 🔑 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@scalppro.com | admin123 |
| **Pro User** | budi@demo.com | demo1234 |
| **VIP User** | siti@demo.com | demo1234 |
| **Free User** | andi@demo.com | demo1234 |

---

## 📁 Project Structure

```
scalppro-trading-platform/
├── app/
│   ├── api/           # API routes (auth, trade, positions, etc.)
│   ├── auth/          # Login/register pages
│   ├── dashboard/     # User dashboard
│   ├── trade/         # Trading interface
│   ├── leaderboard/   # Rankings
│   ├── community/     # Chat rooms
│   ├── subscription/  # Subscription plans
│   ├── admin/         # Admin panel
│   ├── topup/         # Top-up balance
│   └── page.tsx       # Landing page
├── components/        # React components
├── lib/               # Utilities (Prisma, auth, trading engine)
├── prisma/            # Database schema & migrations
├── types/             # TypeScript types
└── public/            # Static assets
```

---

## 🎨 Screenshots

### Dashboard
![Dashboard](docs/screenshots/dashboard.png)

### Trading Interface
![Trade](docs/screenshots/trade.png)

### Leaderboard
![Leaderboard](docs/screenshots/leaderboard.png)

---

## 📊 Database Schema

**Models:**
- `User` - User accounts & virtual balance
- `Position` - Open/closed trading positions
- `Trade` - Trade history
- `Subscription` - User subscriptions
- `ChatRoom` - Chat rooms
- `Message` - Chat messages
- `Leaderboard` - Performance stats
- `TopUp` - Top-up transactions

**Enums:**
- `Role` (USER, ADMIN)
- `SubscriptionTier` (FREE, PRO, VIP)
- `Direction` (BUY, SELL)
- `PositionStatus` (OPEN, CLOSED)
- `PaymentMethod` (BCA, GOPAY, DANA, OVO)

---

## 🧪 Testing

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Build for production
npm run build
```

---

## 📝 Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/trading_platform"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Optional: Socket.io
SOCKET_PORT=3001
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

**For serious development, custom features, or white-label solutions:**
- **WhatsApp:** 081333260292
- **Email:** handoyoyy1@gmail.com

---

## 📄 License

This project is licensed under a **Custom Open-Source License**.

**You can:**
- Use for personal, educational, and commercial purposes
- Modify and distribute the code
- Use as a learning resource

**You should:**
- Show appreciation via donation (seikhlasnya) if this helps you
- Maintain attribution to the original developer

**Donation (Appreciation):**
- **BCA:** 0115339813 (a.n. Miftada Handoyo Yanuar)
- **GoPay/Dana/OVO:** 081333260292

See [LICENSE](LICENSE) for full details.

---

## 👨‍💻 Developer

**Miftada Handoyo Yanuar**

- 📧 Email: handoyoyy1@gmail.com
- 📱 WhatsApp: 081333260292
- 💻 GitHub: [Your GitHub Username]

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Prisma](https://www.prisma.io/) - Next-generation ORM
- [TradingView](https://www.tradingview.com/) - Chart widgets
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS

---

## ⚠️ Disclaimer

This is a **simulation/educational platform**. No real money or real trading is involved. Use at your own risk for educational purposes only.

---

**Built with ❤️ by Miftada Handoyo Yanuar**

*Happy Trading! 📈🚀*
