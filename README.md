# DeFiPulse BSC - Base Mini App

A production-ready DeFi portfolio management and yield optimization platform for Binance Smart Chain, built as a Base Mini App.

## Features

- 🎯 **Automated Yield Aggregation**: Deploy funds across BSC protocols for optimal returns
- 📊 **Cross-Protocol Portfolio Dashboard**: Unified view of all DeFi positions
- 💱 **Gas-Optimized Swapping**: Best execution across multiple DEXes
- 🌊 **Smart Liquidity Provision**: Automated LP reward compounding

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Binance Smart Chain (BSC)
- **Wallet Integration**: OnchainKit + Wagmi
- **Styling**: Tailwind CSS with Coinbase theme
- **Mini App SDK**: Farcaster MiniKit

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here
```

## Architecture

- `/app` - Next.js App Router pages and layouts
- `/app/components` - Reusable React components
- `/public/.well-known` - Farcaster Mini App manifest

## Design System

The app uses the Coinbase theme with:
- Dark navy background (#0F1419)
- Coinbase blue accents (#0052ff)
- Success green (#22c55e)
- Subtle rounded borders (10-16px)

## License

MIT
