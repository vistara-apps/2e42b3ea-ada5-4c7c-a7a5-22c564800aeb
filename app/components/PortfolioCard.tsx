'use client';

interface PortfolioCardProps {
  totalValue: string;
  usdValue: string;
  walletAddress: string;
  progress: number;
}

export function PortfolioCard({ totalValue, usdValue, walletAddress, progress }: PortfolioCardProps) {
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative bg-surface rounded-lg p-6 card-glow overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="relative flex items-center justify-between">
        <div className="space-y-1">
          <div className="text-4xl font-bold text-success">{totalValue}</div>
          <div className="text-sm text-fg-secondary">CrypttyAllnone</div>
          <div className="text-xs text-fg-secondary">Wallet</div>
          <div className="text-sm font-medium text-fg">{walletAddress}</div>
        </div>

        <div className="flex items-center gap-4">
          {/* Progress Circle */}
          <div className="relative w-24 h-24">
            <svg className="w-24 h-24 transform -rotate-90">
              <circle
                cx="48"
                cy="48"
                r="45"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="6"
                fill="none"
              />
              <circle
                cx="48"
                cy="48"
                r="45"
                stroke="#9AFF00"
                strokeWidth="6"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-fg">{progress}</span>
            </div>
          </div>

          {/* USD Value */}
          <div className="text-right">
            <div className="text-2xl font-bold text-fg">{usdValue}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
