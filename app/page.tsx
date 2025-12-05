'use client';

import { useEffect, useState } from 'react';
import { sdk } from '@farcaster/miniapp-sdk';
import { ArrowLeft, X, TrendingUp, Lock, ArrowUpRight } from 'lucide-react';
import { PortfolioCard } from './components/PortfolioCard';
import { StakingCard } from './components/StakingCard';
import { HistorySection } from './components/HistorySection';
import { ConnectWalletButton } from './components/ConnectWalletButton';
import { TabNavigation } from './components/TabNavigation';

export default function Home() {
  const [isConnected, setIsConnected] = useState(false);
  const [activeTab, setActiveTab] = useState<'staking' | 'lending'>('staking');

  useEffect(() => {
    // CRITICAL: Call sdk.actions.ready() to prevent infinite loading
    sdk.actions.ready();
  }, []);

  return (
    <main className="min-h-screen bg-bg pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center justify-between px-4 py-4">
          <button className="p-2 hover:bg-white/5 rounded-lg transition-colors duration-200">
            <ArrowLeft className="w-5 h-5 text-fg" />
          </button>
          
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-fg">DeFi</h1>
            <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
          </div>

          <button className="p-2 hover:bg-white/5 rounded-lg transition-colors duration-200">
            <X className="w-5 h-5 text-fg" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="px-4 pt-6 space-y-4">
        {/* Portfolio Overview */}
        <PortfolioCard 
          totalValue="220"
          usdValue="2.50"
          walletAddress="0x12...44 Jot"
          progress={11}
        />

        {/* Staking Section */}
        <StakingCard 
          amount="9,500"
          apy="3.5"
          protocol="Crypto 24"
          isVerified={true}
        />

        {/* History Sections */}
        <HistorySection 
          title="Ass3yturning history"
          items={[
            { label: 'Yield farming rewards', value: '$660', trend: 'up' }
          ]}
          viewAllLink="/history"
        />

        <HistorySection 
          title="Transaction history"
          items={[]}
          viewAllLink="/transactions"
        />

        {/* Connect Wallet CTA */}
        <div className="pt-4">
          <ConnectWalletButton 
            isConnected={isConnected}
            onConnect={() => setIsConnected(true)}
          />
        </div>
      </div>

      {/* Bottom Gradient Glow */}
      <div className="fixed bottom-0 left-0 right-0 h-32 gradient-glow pointer-events-none" />
    </main>
  );
}
