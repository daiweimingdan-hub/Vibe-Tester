import React from 'react';
import { NavView } from '../types';

interface BottomNavProps {
  activeNavView: NavView;
  onSelectView: (view: NavView) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeNavView, onSelectView }) => {
  const items: { id: NavView; label: string; icon: string }[] = [
    { id: 'stocks', label: 'Stocks', icon: 'show_chart' },
    { id: 'crypto', label: 'Crypto', icon: 'currency_bitcoin' },
    { id: 'summary', label: 'Markets', icon: 'leaderboard' },
    { id: 'forex', label: 'Forex', icon: 'currency_exchange' },
    { id: 'watchlist', label: 'Watchlist', icon: 'star' },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-md border-t border-slate-200 fixed bottom-0 left-0 w-full flex justify-around items-center px-2 py-2 h-16 md:hidden z-40 shadow-lg">
      {items.map((item) => {
        const isActive = activeNavView === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onSelectView(item.id)}
            className={`flex flex-col items-center justify-center transition-all cursor-pointer px-3 py-1 rounded-2xl ${
              isActive
                ? 'text-indigo-600 bg-indigo-50 font-bold'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <span className={`material-symbols-outlined text-[20px] ${isActive ? 'font-fill' : ''}`}>
              {item.icon}
            </span>
            <span className="text-[10px] tracking-wide font-medium">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
