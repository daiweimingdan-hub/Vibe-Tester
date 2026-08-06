import React, { useState } from 'react';
import { PriceAlert, MarketAsset } from '../types';

interface AlertsViewProps {
  alerts: PriceAlert[];
  assets: MarketAsset[];
  onAddAlert: (symbol: string, targetPrice: number, condition: 'above' | 'below') => void;
  onRemoveAlert: (id: string) => void;
}

export const AlertsView: React.FC<AlertsViewProps> = ({
  alerts,
  assets,
  onAddAlert,
  onRemoveAlert,
}) => {
  const [selectedSymbol, setSelectedSymbol] = useState<string>(assets[0]?.symbol || 'NVDA');
  const [targetPrice, setTargetPrice] = useState<number>(assets[0]?.price || 125);
  const [condition, setCondition] = useState<'above' | 'below'>('above');

  const handleSymbolChange = (sym: string) => {
    setSelectedSymbol(sym);
    const found = assets.find((a) => a.symbol === sym);
    if (found) {
      setTargetPrice(found.price);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (targetPrice <= 0) return;
    onAddAlert(selectedSymbol, targetPrice, condition);
  };

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <span className="material-symbols-outlined text-indigo-600">notifications</span>
          Price Alerts Terminal
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Configure real-time alerts for price movements and threshold breaches.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Create Alert Form */}
        <form onSubmit={handleSubmit} className="bg-white border border-slate-200/90 p-6 rounded-3xl shadow-xs space-y-4">
          <h2 className="text-base font-extrabold text-slate-900">Create New Alert</h2>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Asset Ticker</label>
            <select
              value={selectedSymbol}
              onChange={(e) => handleSymbolChange(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs text-slate-900 font-bold focus:outline-none focus:border-indigo-600 focus:bg-white cursor-pointer transition-all"
            >
              {assets.map((a) => (
                <option key={a.symbol} value={a.symbol}>
                  {a.symbol} - {a.name} (${a.price})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Condition</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setCondition('above')}
                className={`py-2.5 text-xs font-bold rounded-2xl border transition-all cursor-pointer ${
                  condition === 'above' 
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-700 shadow-xs' 
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                Rises Above (≥)
              </button>
              <button
                type="button"
                onClick={() => setCondition('below')}
                className={`py-2.5 text-xs font-bold rounded-2xl border transition-all cursor-pointer ${
                  condition === 'below' 
                    ? 'bg-rose-50 border-rose-300 text-rose-700 shadow-xs' 
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                Drops Below (≤)
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Target Price ($)</label>
            <input
              type="number"
              step="any"
              value={targetPrice}
              onChange={(e) => setTargetPrice(Number(e.target.value))}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs text-slate-900 font-data-mono font-bold focus:outline-none focus:border-indigo-600 focus:bg-white transition-all"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-2xl text-xs font-bold cursor-pointer transition-all shadow-xs"
          >
            Create Price Alert
          </button>
        </form>

        {/* Active Alerts List */}
        <div className="lg:col-span-2 bg-white border border-slate-200/90 p-6 rounded-3xl shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900">Active Price Alerts ({alerts.length})</h2>
          </div>

          {alerts.length === 0 ? (
            <div className="text-center py-12 text-xs font-medium text-slate-400">
              No active price alerts set yet. Create your first alert using the form on the left!
            </div>
          ) : (
            <div className="space-y-3">
              {alerts.map((alert) => {
                const currentAsset = assets.find((a) => a.symbol === alert.symbol);
                return (
                  <div
                    key={alert.id}
                    className="bg-slate-50 border border-slate-200/80 p-4 rounded-2xl flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-extrabold text-xs">
                        {alert.symbol.substring(0, 3)}
                      </div>
                      <div>
                        <div className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
                          <span>{alert.symbol}</span>
                          <span className="text-xs font-medium text-slate-500">{alert.name}</span>
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">
                          Alert when price is <span className="font-bold text-slate-900">{alert.condition}</span>{' '}
                          <span className="font-data-mono font-extrabold text-indigo-600">${alert.targetPrice}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      {currentAsset && (
                        <div className="text-right hidden sm:block font-data-mono text-xs">
                          <div className="text-[10px] text-slate-400 font-medium">Current</div>
                          <div className="font-bold text-slate-900">${currentAsset.price}</div>
                        </div>
                      )}

                      <button
                        onClick={() => onRemoveAlert(alert.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-slate-200/60 rounded-xl transition-colors cursor-pointer"
                        title="Delete Alert"
                      >
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
