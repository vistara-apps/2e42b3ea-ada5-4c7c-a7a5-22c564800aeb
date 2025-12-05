'use client';

import { TrendingUp, Lock } from 'lucide-react';

interface StakingCardProps {
  amount: string;
  apy: string;
  protocol: string;
  isVerified: boolean;
}

export function StakingCard({ amount, apy, protocol, isVerified }: StakingCardProps) {
  return (
    <div className="bg-surface rounded-lg p-4 card-glow">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-semibold text-fg">Staking</h3>
        {isVerified && (
          <div className="flex items-center gap-1 px-2 py-1 bg-success/20 rounded-full">
            <div className="w-2 h-2 bg-success rounded-full" />
            <span className="text-xs text-success font-medium">Cod. Exchang</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
            <div className="w-8 h-8 bg-accent rounded-full" />
          </div>
          
          <div>
            <div className="text-lg font-bold text-fg">${amount}</div>
            <div className="text-xs text-fg-secondary">
              {protocol} • May • ${apy} <span className="text-success">Bil/m</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <button className="p-2 bg-success/20 rounded-lg hover:bg-success/30 transition-colors duration-200">
            <TrendingUp className="w-4 h-4 text-success" />
          </button>
          <button className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors duration-200">
            <Lock className="w-4 h-4 text-fg" />
          </button>
        </div>
      </div>
    </div>
  );
}
