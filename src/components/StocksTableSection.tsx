import React from 'react';
import { MarketAsset } from '../types';

interface StocksTableSectionProps {
  title: string;
  flagUrl?: string;
  stocks: MarketAsset[];
  onSelectAsset: (asset: MarketAsset) => void;
  watchlistSymbols: string[];
  onToggleWatchlist: (symbol: string, e: React.MouseEvent) => void;
  onSeeAllClick?: () => void;
}

export const StocksTableSection: React.FC<StocksTableSectionProps> = ({
  title,
  flagUrl,
  stocks,
  onSelectAsset,
  watchlistSymbols,
  onToggleWatchlist,
  onSeeAllClick,
}) => {
  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <h2 
          onClick={onSeeAllClick}
          className="text-xl font-extrabold text-slate-900 flex items-center gap-2 cursor-pointer hover:text-indigo-600 transition-colors"
        >
          {flagUrl && (
            <img 
              src={flagUrl} 
              alt="Flag" 
              className="w-6 h-6 rounded-full object-cover border border-slate-200" 
            />
          )}
          <span>{title}</span>
          <span className="material-symbols-outlined text-xl">chevron_right</span>
        </h2>
      </div>

      <div className="bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80">
                <th className="py-3.5 px-5 font-bold text-slate-500 text-xs uppercase tracking-wider sticky left-0 bg-slate-50/80 z-10">
                  Symbol
                </th>
                <th className="py-3.5 px-5 font-bold text-slate-500 text-xs uppercase tracking-wider text-right">
                  Price
                </th>
                <th className="py-3.5 px-5 font-bold text-slate-500 text-xs uppercase tracking-wider text-right">
                  Change
                </th>
                <th className="py-3.5 px-5 font-bold text-slate-500 text-xs uppercase tracking-wider text-right hidden sm:table-cell">
                  Vol
                </th>
                <th className="py-3.5 px-5 font-bold text-slate-500 text-xs uppercase tracking-wider text-center w-12">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stocks.map((stock) => {
                const isUp = stock.change >= 0;
                const isWatchlisted = watchlistSymbols.includes(stock.symbol);

                return (
                  <tr
                    key={stock.symbol}
                    onClick={() => onSelectAsset(stock)}
                    className="hover:bg-slate-50/90 transition-colors group h-14 cursor-pointer"
                  >
                    <td className="py-2.5 px-5 sticky left-0 bg-white group-hover:bg-slate-50/90 transition-colors z-10">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 border border-slate-100"
                          style={{ backgroundColor: stock.badgeBg, color: stock.badgeColor }}
                        >
                          {stock.badgeText}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-slate-900 leading-tight flex items-center gap-1.5 group-hover:text-indigo-600 transition-colors">
                            {stock.symbol}
                          </div>
                          <div className="text-xs text-slate-500 truncate max-w-[140px]">
                            {stock.name}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-2.5 px-5 text-right font-data-mono text-sm text-slate-900 font-bold">
                      {stock.price > 1000 
                        ? stock.price.toLocaleString('en-US', { minimumFractionDigits: 2 })
                        : stock.price.toFixed(stock.price < 10 ? 4 : 2)}
                    </td>

                    <td className="py-2.5 px-5 text-right">
                      <span className={`font-data-mono text-xs font-semibold px-2.5 py-1 rounded-full inline-block ${
                        isUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                      }`}>
                        {isUp ? '+' : ''}{stock.changePercent.toFixed(2)}%
                      </span>
                    </td>

                    <td className="py-2.5 px-5 text-right font-data-mono text-xs text-slate-500 hidden sm:table-cell">
                      {stock.volume}
                    </td>

                    <td className="py-2.5 px-5 text-center">
                      <button
                        onClick={(e) => onToggleWatchlist(stock.symbol, e)}
                        className="p-1.5 rounded-xl hover:bg-slate-100 transition-colors text-slate-400 hover:text-amber-500 cursor-pointer"
                        title={isWatchlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
                      >
                        <span className={`material-symbols-outlined text-xl ${isWatchlisted ? 'font-fill text-amber-500' : ''}`}>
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

        <div className="p-4 border-t border-slate-100 text-center bg-slate-50/50">
          <button
            onClick={onSeeAllClick}
            className="text-indigo-600 hover:text-indigo-700 transition-colors font-semibold text-sm inline-flex items-center gap-1 cursor-pointer"
          >
            See all most actively traded assets
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </button>
        </div>
      </div>
    </section>
  );
};
