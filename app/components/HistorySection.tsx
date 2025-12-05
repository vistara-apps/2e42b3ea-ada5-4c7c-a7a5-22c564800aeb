'use client';

import { ArrowUpRight } from 'lucide-react';

interface HistoryItem {
  label: string;
  value: string;
  trend?: 'up' | 'down';
}

interface HistorySectionProps {
  title: string;
  items: HistoryItem[];
  viewAllLink: string;
}

export function HistorySection({ title, items, viewAllLink }: HistorySectionProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-fg">{title}</h3>
        <button className="text-xs text-accent hover:text-accent/80 transition-colors duration-200 flex items-center gap-1">
          See all
          <ArrowUpRight className="w-3 h-3" />
        </button>
      </div>

      {items.length > 0 ? (
        <div className="space-y-2">
          {items.map((item, index) => (
            <div 
              key={index}
              className="bg-surface rounded-lg p-4 flex items-center justify-between hover:bg-white/5 transition-colors duration-200 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-accent rounded-full" />
                </div>
                <span className="text-sm text-fg">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-success">{item.value}</span>
                {item.trend === 'up' && (
                  <ArrowUpRight className="w-4 h-4 text-success" />
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-surface rounded-lg p-6 text-center">
          <p className="text-sm text-fg-secondary">No transactions yet</p>
        </div>
      )}
    </div>
  );
}
