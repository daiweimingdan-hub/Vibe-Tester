import React from 'react';
import { NavView } from '../types';

interface SideNavProps {
  activeNavView: NavView;
  onSelectView: (view: NavView) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const SideNav: React.FC<SideNavProps> = ({
  activeNavView,
  onSelectView,
  isOpenMobile,
  onCloseMobile,
}) => {
  const navItems: { id: NavView; label: string; icon: string }[] = [
    { id: 'summary', label: 'Market Summary', icon: 'dashboard' },
    { id: 'calendar', label: 'Economic Calendar', icon: 'calendar_today' },
    { id: 'news', label: 'News Feed', icon: 'article' },
    { id: 'screener', label: 'Screener', icon: 'filter_alt' },
    { id: 'alerts', label: 'Alerts', icon: 'notifications' },
    { id: 'watchlist', label: 'Watchlist', icon: 'star' },
  ];

  const handleItemClick = (id: NavView) => {
    onSelectView(id);
    onCloseMobile();
  };

  return (
    <>
      {/* Desktop Sticky SideNav */}
      <aside className="hidden md:flex flex-col w-64 shrink-0 py-6 border border-slate-200/80 bg-white rounded-3xl shadow-xs h-[calc(100vh-100px)] sticky top-[80px]">
        <div className="px-6 mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Navigation</h2>
        </div>
        <nav className="flex flex-col gap-1.5 px-3 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = activeNavView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl transition-all cursor-pointer ${
                  isActive
                    ? 'text-white bg-indigo-600 font-semibold shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span className="material-symbols-outlined text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Drawer Overlay */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div 
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative w-72 max-w-[80vw] bg-white h-full shadow-2xl p-6 flex flex-col z-10 border-r border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
              <div className="font-extrabold text-lg text-slate-900">Navigation</div>
              <button 
                onClick={onCloseMobile}
                className="p-1 rounded-xl text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <nav className="flex flex-col gap-1.5">
              {navItems.map((item) => {
                const isActive = activeNavView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all cursor-pointer text-sm font-medium ${
                      isActive
                        ? 'text-white bg-indigo-600 font-bold shadow-sm'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span className="material-symbols-outlined text-xl">{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
};
