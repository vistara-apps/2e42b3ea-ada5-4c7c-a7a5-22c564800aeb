'use client';

import { Lock } from 'lucide-react';

interface ConnectWalletButtonProps {
  isConnected: boolean;
  onConnect: () => void;
}

export function ConnectWalletButton({ isConnected, onConnect }: ConnectWalletButtonProps) {
  if (isConnected) return null;

  return (
    <button
      onClick={onConnect}
      className="w-full bg-gradient-to-r from-[#9AFF00] to-[#7FD800] text-black font-semibold py-4 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#9AFF00]/30 transition-all duration-300 relative overflow-hidden group"
    >
      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      <Lock className="w-5 h-5 relative z-10" />
      <span className="relative z-10">Connect Wallet</span>
    </button>
  );
}
