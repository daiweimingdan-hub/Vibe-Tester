import React, { useState, useEffect } from 'react';
import { MarketAsset } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  assets: MarketAsset[];
  onSelectAsset: (asset: MarketAsset) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  assets,
  onSelectAsset,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // search trigger
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredAssets = query.trim() === ''
    ? assets.slice(0, 8)
    : assets.filter(
        (a) =>
          a.symbol.toLowerCase().includes(query.toLowerCase()) ||
          a.name.toLowerCase().includes(query.toLowerCase()) ||
          a.category.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-900/40 backdrop-blur-md animate-fadeIn">
      <div 
        className="bg-white border border-slate-200/90 rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Box */}
        <div className="p-4 border-b border-slate-200 flex items-center gap-3 bg-slate-50/80">
          <span className="material-symbols-outlined text-indigo-600 text-xl">search</span>
          <input
            type="text"
            placeholder="Search tickers, indices, crypto, forex... (e.g. NVDA, SPX, BTC)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent border-none text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-xl bg-slate-200/70 text-slate-600 hover:text-slate-900 font-bold text-xs px-2.5 cursor-pointer"
          >
            ESC
          </button>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-3 space-y-1">
          <div className="px-3 py-1 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
            {query.trim() === '' ? 'Popular Market Tickers' : `Search Results (${filteredAssets.length})`}
          </div>

          {filteredAssets.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500 font-medium">
              No market symbol found matching "{query}".
            </div>
          ) : (
            filteredAssets.map((asset) => {
              const isUp = asset.change >= 0;
              return (
                <div
                  key={asset.symbol}
                  onClick={() => {
                    onSelectAsset(asset);
                    onClose();
                  }}
                  className="p-3 hover:bg-slate-50 rounded-2xl flex items-center justify-between cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 border border-slate-100"
                      style={{ backgroundColor: asset.badgeBg, color: asset.badgeColor }}
                    >
                      {asset.badgeText}
                    </div>
                    <div>
                      <div className="font-extrabold text-xs text-slate-900 flex items-center gap-2">
                        <span>{asset.symbol}</span>
                        <span className="text-[10px] font-bold text-slate-400 px-2 py-0.5 rounded-full bg-slate-100">{asset.category}</span>
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">{asset.name}</div>
                    </div>
                  </div>

                  <div className="text-right font-data-mono text-xs">
                    <div className="font-extrabold text-slate-900">${asset.price}</div>
                    <div className={`text-xs font-bold ${isUp ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {isUp ? '+' : ''}{asset.changePercent.toFixed(2)}%
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
