import React, { useState } from 'react';
import { MarketAsset, MarketCategory } from '../types';

interface ScreenerViewProps {
  assets: MarketAsset[];
  onSelectAsset: (asset: MarketAsset) => void;
  watchlistSymbols: string[];
  onToggleWatchlist: (symbol: string, e: React.MouseEvent) => void;
}

export const ScreenerView: React.FC<ScreenerViewProps> = ({
  assets,
  onSelectAsset,
  watchlistSymbols,
  onToggleWatchlist,
}) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [performanceFilter, setPerformanceFilter] = useState<'all' | 'gainers' | 'losers'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'price' | 'changePercent' | 'volume'>('changePercent');

  const filtered = assets.filter((asset) => {
    if (categoryFilter !== 'All' && asset.category !== categoryFilter) return false;
    if (performanceFilter === 'gainers' && asset.change < 0) return false;
    if (performanceFilter === 'losers' && asset.change >= 0) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return asset.symbol.toLowerCase().includes(q) || asset.name.toLowerCase().includes(q);
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'changePercent') return Math.abs(b.changePercent) - Math.abs(a.changePercent);
    if (sortBy === 'price') return b.price - a.price;
    return 0;
  });

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <span className="material-symbols-outlined text-indigo-600">filter_alt</span>
          Market Screener
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Filter stocks, indices, crypto, forex, and futures across performance, volume, and sector metrics.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200/90 p-5 rounded-3xl shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {/* Search Input */}
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3.5 top-2.5 text-base text-slate-400">search</span>
            <input
              type="text"
              placeholder="Search ticker or name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-2 text-xs text-slate-900 font-medium focus:outline-none focus:border-indigo-600 focus:bg-white transition-all"
            />
          </div>

          {/* Category Dropdown */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-600 focus:bg-white cursor-pointer transition-all"
          >
            <option value="All">All Categories</option>
            <option value="Stocks">Stocks</option>
            <option value="Indices">Indices</option>
            <option value="Crypto">Crypto</option>
            <option value="Forex">Forex</option>
            <option value="Futures">Futures</option>
            <option value="Government bond">Government bonds</option>
          </select>

          {/* Performance Filter */}
          <select
            value={performanceFilter}
            onChange={(e) => setPerformanceFilter(e.target.value as any)}
            className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-600 focus:bg-white cursor-pointer transition-all"
          >
            <option value="all">All Movements</option>
            <option value="gainers">Top Gainers (+)</option>
            <option value="losers">Top Losers (-)</option>
          </select>

          {/* Sort By */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-indigo-600 focus:bg-white cursor-pointer transition-all"
          >
            <option value="changePercent">Sort by % Volatility</option>
            <option value="price">Sort by Price</option>
          </select>
        </div>
      </div>

      {/* Results Table */}
      <div className="bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-5">Symbol</th>
                <th className="py-3.5 px-5">Category</th>
                <th className="py-3.5 px-5 text-right">Price</th>
                <th className="py-3.5 px-5 text-right">Change %</th>
                <th className="py-3.5 px-5 text-right">Volume</th>
                <th className="py-3.5 px-5 text-center">Watchlist</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-xs font-medium text-slate-400">
                    No assets found matching screener criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((asset) => {
                  const isUp = asset.change >= 0;
                  const isWatchlisted = watchlistSymbols.includes(asset.symbol);

                  return (
                    <tr
                      key={asset.symbol}
                      onClick={() => onSelectAsset(asset)}
                      className="hover:bg-slate-50/90 transition-colors cursor-pointer h-14"
                    >
                      <td className="py-2.5 px-5">
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 border border-slate-100"
                            style={{ backgroundColor: asset.badgeBg, color: asset.badgeColor }}
                          >
                            {asset.badgeText}
                          </div>
                          <div>
                            <div className="font-extrabold text-xs text-slate-900">{asset.symbol}</div>
                            <div className="text-xs text-slate-500">{asset.name}</div>
                          </div>
                        </div>
                      </td>

                      <td className="py-2.5 px-5 text-xs font-bold text-slate-600">
                        {asset.category}
                      </td>

                      <td className="py-2.5 px-5 text-right font-data-mono text-xs font-bold text-slate-900">
                        ${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </td>

                      <td className="py-2.5 px-5 text-right">
                        <span className={`font-data-mono text-xs font-bold px-2.5 py-0.5 rounded-full inline-block ${
                          isUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                        }`}>
                          {isUp ? '+' : ''}{asset.changePercent.toFixed(2)}%
                        </span>
                      </td>

                      <td className="py-2.5 px-5 text-right font-data-mono text-xs text-slate-500 font-medium">
                        {asset.volume}
                      </td>

                      <td className="py-2.5 px-5 text-center">
                        <button
                          onClick={(e) => onToggleWatchlist(asset.symbol, e)}
                          className={`p-1.5 rounded-xl hover:bg-slate-100 transition-colors ${
                            isWatchlisted ? 'text-amber-500' : 'text-slate-400 hover:text-amber-500'
                          }`}
                        >
                          <span className={`material-symbols-outlined text-xl ${isWatchlisted ? 'font-fill' : ''}`}>
                            star
                          </span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
