'use client';

interface TabNavigationProps {
  activeTab: 'staking' | 'lending';
  onTabChange: (tab: 'staking' | 'lending') => void;
}

export function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  return (
    <div className="flex items-center gap-1 bg-surface rounded-lg p-1">
      <button
        onClick={() => onTabChange('staking')}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
          activeTab === 'staking'
            ? 'bg-accent text-white'
            : 'text-fg-secondary hover:text-fg'
        }`}
      >
        Staking
      </button>
      <button
        onClick={() => onTabChange('lending')}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
          activeTab === 'lending'
            ? 'bg-accent text-white'
            : 'text-fg-secondary hover:text-fg'
        }`}
      >
        Lending
      </button>
    </div>
  );
}
