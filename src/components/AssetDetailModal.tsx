import React, { useState } from 'react';
import { MarketAsset } from '../types';

interface AssetDetailModalProps {
  asset: MarketAsset | null;
  onClose: () => void;
  isWatchlisted: boolean;
  onToggleWatchlist: (symbol: string) => void;
  onCreateAlert: (symbol: string, currentPrice: number) => void;
}

type Timeframe = '1D' | '1W' | '1M' | '1Y' | '5Y' | 'ALL';

export const AssetDetailModal: React.FC<AssetDetailModalProps> = ({
  asset,
  onClose,
  isWatchlisted,
  onToggleWatchlist,
  onCreateAlert,
}) => {
  if (!asset) return null;

  const [activeTimeframe, setActiveTimeframe] = useState<Timeframe>('1D');
  const [tradeAction, setTradeAction] = useState<'buy' | 'sell' | null>(null);
  const [tradeQuantity, setTradeQuantity] = useState<number>(1);
  const [tradeExecuted, setTradeExecuted] = useState<boolean>(false);

  const isUp = asset.change >= 0;
  const strokeColor = isUp ? '#089981' : '#F23645';

  // Generate synthetic timeframe chart data based on activeTimeframe
  const generateChartPoints = (tf: Timeframe) => {
    let count = 20;
    if (tf === '1W') count = 30;
    if (tf === '1M') count = 40;
    if (tf === '1Y') count = 60;
    if (tf === '5Y') count = 80;

    const base = asset.price;
    const points: number[] = [];
    let current = base * (tf === '1D' ? 0.98 : tf === '1M' ? 0.90 : 0.82);

    for (let i = 0; i < count; i++) {
      const randomShift = (Math.random() - (isUp ? 0.45 : 0.52)) * (base * 0.015);
      current += randomShift;
      points.push(current);
    }
    // ensure last point equals current price
    points[points.length - 1] = asset.price;
    return points;
  };

  const chartPoints = generateChartPoints(activeTimeframe);
  const minVal = Math.min(...chartPoints);
  const maxVal = Math.max(...chartPoints);
  const range = maxVal - minVal || 1;

  const normalizedPoints = chartPoints.map((val, idx) => {
    const x = (idx / (chartPoints.length - 1)) * 300;
    const y = 140 - ((val - minVal) / range) * 120;
    return `${x},${y}`;
  });

  const pathD = `M ${normalizedPoints.join(' L ')}`;
  const areaD = `M 0,150 L ${normalizedPoints.join(' L ')} L 300,150 Z`;

  const handleExecuteTrade = (e: React.FormEvent) => {
    e.preventDefault();
    setTradeExecuted(true);
    setTimeout(() => {
      setTradeExecuted(false);
      setTradeAction(null);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fadeIn">
      <div 
        className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-md z-20">
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-sm shadow-xs border border-slate-100"
              style={{ backgroundColor: asset.badgeBg, color: asset.badgeColor }}
            >
              {asset.badgeText}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold">{asset.symbol}</h2>
                <span className="text-xs text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full font-medium">
                  {asset.category}
                </span>
              </div>
              <p className="text-xs text-slate-500">{asset.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleWatchlist(asset.symbol)}
              className={`p-2 rounded-2xl border transition-all cursor-pointer ${
                isWatchlisted 
                  ? 'bg-amber-50 text-amber-500 border-amber-200' 
                  : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
              }`}
              title={isWatchlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
            >
              <span className={`material-symbols-outlined text-xl ${isWatchlisted ? 'font-fill' : ''}`}>
                star
              </span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 flex-1 space-y-6">
          {/* Price Header */}
          <div className="flex items-baseline justify-between flex-wrap gap-4">
            <div>
              <div className="text-3xl font-data-mono font-black text-slate-900 tracking-tight">
                ${asset.price.toLocaleString('en-US', { minimumFractionDigits: asset.price < 10 ? 4 : 2 })}
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-xs font-data-mono font-bold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                  isUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                }`}>
                  <span className="material-symbols-outlined text-sm">
                    {isUp ? 'trending_up' : 'trending_down'}
                  </span>
                  <span>
                    {isUp ? '+' : ''}{asset.change.toFixed(2)} ({isUp ? '+' : ''}{asset.changePercent.toFixed(2)}%)
                  </span>
                </span>
                <span className="text-xs text-slate-400 font-medium">Today</span>
              </div>
            </div>

            {/* Timeframe selector */}
            <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl border border-slate-200">
              {(['1D', '1W', '1M', '1Y', '5Y', 'ALL'] as Timeframe[]).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setActiveTimeframe(tf)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTimeframe === tf 
                      ? 'bg-indigo-600 text-white shadow-xs' 
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Chart Canvas */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 h-56 relative overflow-hidden flex flex-col justify-between">
            <div className="flex justify-between items-center text-xs text-slate-500 font-data-mono">
              <span>High: ${maxVal.toFixed(2)}</span>
              <span>Low: ${minVal.toFixed(2)}</span>
            </div>

            <svg className="w-full h-36" viewBox="0 0 300 150" preserveAspectRatio="none">
              <defs>
                <linearGradient id="modalChartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={strokeColor} stopOpacity="0.25" />
                  <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path d={areaD} fill="url(#modalChartGradient)" />
              <path 
                d={pathD} 
                fill="none" 
                stroke={strokeColor} 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />
            </svg>

            <div className="flex justify-between items-center text-[11px] text-slate-400 font-data-mono">
              <span>09:30 AM</span>
              <span>12:00 PM</span>
              <span>04:00 PM</span>
            </div>
          </div>

          {/* Key Statistics Grid */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">
              Key Market Statistics
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-2xl">
                <div className="text-xs text-slate-500">24h High</div>
                <div className="text-sm font-data-mono font-bold text-slate-900 mt-1">${asset.high24h}</div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-2xl">
                <div className="text-xs text-slate-500">24h Low</div>
                <div className="text-sm font-data-mono font-bold text-slate-900 mt-1">${asset.low24h}</div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-2xl">
                <div className="text-xs text-slate-500">Volume</div>
                <div className="text-sm font-data-mono font-bold text-slate-900 mt-1">{asset.volume}</div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-2xl">
                <div className="text-xs text-slate-500">Market Cap</div>
                <div className="text-sm font-data-mono font-bold text-slate-900 mt-1">{asset.marketCap || 'N/A'}</div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-2xl">
                <div className="text-xs text-slate-500">Open</div>
                <div className="text-sm font-data-mono font-bold text-slate-900 mt-1">${asset.openPrice || asset.price}</div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-2xl">
                <div className="text-xs text-slate-500">Prev Close</div>
                <div className="text-sm font-data-mono font-bold text-slate-900 mt-1">${asset.prevClose || asset.price}</div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-2xl">
                <div className="text-xs text-slate-500">P/E Ratio</div>
                <div className="text-sm font-data-mono font-bold text-slate-900 mt-1">{asset.peRatio || 'N/A'}</div>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-2xl">
                <div className="text-xs text-slate-500">Region</div>
                <div className="text-sm font-bold text-slate-900 mt-1">{asset.region || 'Global'}</div>
              </div>
            </div>
          </div>

          {/* Description */}
          {asset.description && (
            <div>
              <h3 className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">About {asset.name}</h3>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
                {asset.description}
              </p>
            </div>
          )}

          {/* Paper Trade / Action Panel */}
          <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onCreateAlert(asset.symbol, asset.price)}
              className="flex-1 min-w-[140px] bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 py-3 px-4 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <span className="material-symbols-outlined text-sm">notifications</span>
              <span>Set Alert</span>
            </button>

            <button
              onClick={() => setTradeAction('buy')}
              className="flex-1 min-w-[120px] bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
            >
              <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
              <span>Buy {asset.symbol}</span>
            </button>

            <button
              onClick={() => setTradeAction('sell')}
              className="flex-1 min-w-[120px] bg-rose-600 hover:bg-rose-700 text-white py-3 px-4 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
            >
              <span className="material-symbols-outlined text-sm">sell</span>
              <span>Sell {asset.symbol}</span>
            </button>
          </div>

          {/* Paper Trade Form Modal Sub-panel */}
          {tradeAction && (
            <form onSubmit={handleExecuteTrade} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl space-y-3 animate-fadeIn">
              <div className="flex justify-between items-center text-sm font-extrabold text-slate-900">
                <span>Paper Trade: {tradeAction.toUpperCase()} {asset.symbol}</span>
                <button type="button" onClick={() => setTradeAction(null)} className="text-slate-400 hover:text-slate-700 cursor-pointer">✕</button>
              </div>

              {tradeExecuted ? (
                <div className="bg-emerald-50 text-emerald-700 p-3 rounded-xl text-xs font-bold text-center border border-emerald-200">
                  ✓ Order Executed: {tradeAction.toUpperCase()} {tradeQuantity} {asset.symbol} at ${asset.price}!
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>Execution Price:</span>
                    <span className="font-data-mono font-bold text-slate-900">${asset.price}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span>Quantity:</span>
                    <input 
                      type="number" 
                      min="1"
                      value={tradeQuantity} 
                      onChange={(e) => setTradeQuantity(Number(e.target.value))}
                      className="w-20 bg-white border border-slate-200 rounded-xl px-2 py-1 text-right text-xs font-data-mono text-slate-900 font-bold"
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold pt-2 border-t border-slate-200">
                    <span>Total Cost:</span>
                    <span className="font-data-mono text-sm text-indigo-600">
                      ${(asset.price * tradeQuantity).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <button
                    type="submit"
                    className={`w-full py-2.5 rounded-xl font-bold text-xs text-white cursor-pointer shadow-xs ${
                      tradeAction === 'buy' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-600 hover:bg-rose-700'
                    }`}
                  >
                    Confirm {tradeAction.toUpperCase()}
                  </button>
                </>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
