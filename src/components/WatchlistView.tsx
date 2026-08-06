import React from 'react';
import { MarketAsset } from '../types';

interface WatchlistViewProps {
  assets: MarketAsset[];
  watchlistSymbols: string[];
  onSelectAsset: (asset: MarketAsset) => void;
  onToggleWatchlist: (symbol: string, e: React.MouseEvent) => void;
}

export const WatchlistView: React.FC<WatchlistViewProps> = ({
  assets,
  watchlistSymbols,
  onSelectAsset,
  onToggleWatchlist,
}) => {
  const watchlistedAssets = assets.filter((a) => watchlistSymbols.includes(a.symbol));

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-slate-200 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="material-symbols-outlined text-amber-500 font-fill">star</span>
            My Custom Watchlist
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Track your favorite stocks, indices, crypto, and forex pairs in real time.
          </p>
        </div>

        <div className="text-xs font-data-mono font-bold px-3.5 py-1.5 bg-white border border-slate-200 rounded-2xl text-indigo-600 shadow-xs">
          {watchlistedAssets.length} saved assets
        </div>
      </div>

      {watchlistedAssets.length === 0 ? (
        <div className="bg-white border border-slate-200/90 rounded-3xl p-12 text-center space-y-3 shadow-xs">
          <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center mx-auto border border-amber-200">
            <span className="material-symbols-outlined text-2xl font-fill">star</span>
          </div>
          <h2 className="text-base font-extrabold text-slate-900">Your Watchlist is Empty</h2>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Click the star icon next to any stock, index, or cryptocurrency to pin it to your personal watchlist for fast access.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Symbol</th>
                  <th className="py-3.5 px-5">Category</th>
                  <th className="py-3.5 px-5 text-right">Price</th>
                  <th className="py-3.5 px-5 text-right">Today Change</th>
                  <th className="py-3.5 px-5 text-right">24h High / Low</th>
                  <th className="py-3.5 px-5 text-center">Remove</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {watchlistedAssets.map((asset) => {
                  const isUp = asset.change >= 0;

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
                        ${asset.high24h} / ${asset.low24h}
                      </td>

                      <td className="py-2.5 px-5 text-center">
                        <button
                          onClick={(e) => onToggleWatchlist(asset.symbol, e)}
                          className="p-1.5 text-amber-500 hover:text-rose-600 rounded-xl hover:bg-slate-100 transition-colors"
                          title="Remove from Watchlist"
                        >
                          <span className="material-symbols-outlined text-xl font-fill">
                            star
                          </span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
