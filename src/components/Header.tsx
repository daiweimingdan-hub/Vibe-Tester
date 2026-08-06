import React from 'react';
import { NavView } from '../types';

interface HeaderProps {
  activeNavView: NavView;
  onSelectView: (view: NavView) => void;
  onOpenSearch: () => void;
  onOpenGetStarted: () => void;
  onToggleMobileDrawer: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeNavView,
  onSelectView,
  onOpenSearch,
  onOpenGetStarted,
  onToggleMobileDrawer,
}) => {
  return (
    <>
      {/* Desktop TopAppBar */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 justify-between items-center w-full px-6 h-14 sticky top-0 z-40 hidden md:flex shadow-xs">
        <div className="flex items-center gap-4">
          <button 
            onClick={onToggleMobileDrawer}
            className="text-slate-600 hover:bg-slate-100 transition-colors p-2 rounded-xl cursor-pointer"
            title="Toggle Menu"
          >
            <span className="material-symbols-outlined text-xl">menu</span>
          </button>
          <div 
            className="font-black text-xl tracking-tight text-slate-900 cursor-pointer flex items-center gap-2.5"
            onClick={() => onSelectView('summary')}
          >
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
              M
            </div>
            <span>Markets</span>
            <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-mono font-bold tracking-wide">
              LIVE
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={onOpenSearch}
            className="flex items-center gap-2 text-slate-500 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 transition-all px-4 py-2 rounded-full text-xs font-medium cursor-pointer"
          >
            <span className="material-symbols-outlined text-base">search</span>
            <span>Search symbols (Cmd+K)</span>
          </button>
          <button 
            onClick={onOpenGetStarted}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full font-semibold text-xs shadow-xs transition-all cursor-pointer hover:shadow-indigo-200"
          >
            Get started
          </button>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="md:hidden px-4 py-3 flex justify-between items-center bg-white sticky top-0 z-30 border-b border-slate-200 shadow-xs">
        <div className="flex items-center gap-2">
          <button onClick={onToggleMobileDrawer} className="p-1.5 text-slate-700 cursor-pointer rounded-lg hover:bg-slate-100">
            <span className="material-symbols-outlined">menu</span>
          </button>
          <div 
            onClick={() => onSelectView('summary')}
            className="font-extrabold text-lg tracking-tight flex items-center text-slate-900 cursor-pointer gap-2"
          >
            <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
              M
            </div>
            <span>Markets</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={onOpenSearch} className="p-1.5 text-slate-700 cursor-pointer rounded-lg hover:bg-slate-100">
            <span className="material-symbols-outlined">search</span>
          </button>
          <button 
            onClick={onOpenGetStarted}
            className="bg-indigo-600 text-white px-3.5 py-1.5 rounded-full font-semibold text-xs cursor-pointer active:scale-95 transition-transform"
          >
            Get started
          </button>
        </div>
      </header>
    </>
  );
};
