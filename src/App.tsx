import React, { useState, useEffect } from 'react';
import { 
  MarketAsset, 
  MarketCategory, 
  NavView, 
  PriceAlert 
} from './types';
import { INITIAL_ASSETS, ECONOMIC_EVENTS, NEWS_ARTICLES } from './data/marketsData';

import { Header } from './components/Header';
import { SideNav } from './components/SideNav';
import { BottomNav } from './components/BottomNav';
import { WorldIndicesSection } from './components/WorldIndicesSection';
import { StocksTableSection } from './components/StocksTableSection';
import { AssetDetailModal } from './components/AssetDetailModal';
import { EconomicCalendarView } from './components/EconomicCalendarView';
import { NewsFeedView } from './components/NewsFeedView';
import { ScreenerView } from './components/ScreenerView';
import { AlertsView } from './components/AlertsView';
import { WatchlistView } from './components/WatchlistView';
import { SearchModal } from './components/SearchModal';
import { GetStartedModal } from './components/GetStartedModal';

export default function App() {
  // State
  const [assets, setAssets] = useState<MarketAsset[]>(INITIAL_ASSETS);
  const [activeNavView, setActiveNavView] = useState<NavView>('summary');
  const [activeCategoryTab, setActiveCategoryTab] = useState<MarketCategory>('Indices');
  const [selectedAsset, setSelectedAsset] = useState<MarketAsset | null>(null);
  const [watchlistSymbols, setWatchlistSymbols] = useState<string[]>(['NVDA', 'SPX', 'BTCUSD', 'AAPL']);
  const [alerts, setAlerts] = useState<PriceAlert[]>([
    {
      id: 'al-1',
      symbol: 'NVDA',
      name: 'NVIDIA Corp',
      targetPrice: 130,
      condition: 'above',
      createdAt: 'Today',
      triggered: false,
    },
  ]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isGetStartedOpen, setIsGetStartedOpen] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isLiveUpdating, setIsLiveUpdating] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Live simulation ticker: slightly fluctuates price every 3.5 seconds
  useEffect(() => {
    if (!isLiveUpdating) return;

    const interval = setInterval(() => {
      setAssets((prevAssets) =>
        prevAssets.map((asset) => {
          // 40% chance an asset updates on each tick
          if (Math.random() > 0.4) return asset;

          const percentShift = (Math.random() - 0.48) * 0.004; // -0.2% to +0.2%
          const priceDelta = asset.price * percentShift;
          const newPrice = Math.max(0.0001, Number((asset.price + priceDelta).toFixed(asset.price < 10 ? 4 : 2)));
          const newChange = Number((asset.change + priceDelta).toFixed(2));
          const newChangePercent = Number((((newPrice - (asset.prevClose || asset.price)) / (asset.prevClose || asset.price)) * 100).toFixed(2));

          // Check alerts for this symbol
          alerts.forEach((alert) => {
            if (alert.symbol === asset.symbol && !alert.triggered) {
              if (
                (alert.condition === 'above' && newPrice >= alert.targetPrice) ||
                (alert.condition === 'below' && newPrice <= alert.targetPrice)
              ) {
                showToast(`🔔 ALERT TRIGGERED: ${alert.symbol} is now $${newPrice} (${alert.condition} $${alert.targetPrice})!`);
                setAlerts((prev) =>
                  prev.map((a) => (a.id === alert.id ? { ...a, triggered: true } : a))
                );
              }
            }
          });

          return {
            ...asset,
            price: newPrice,
            change: newChange,
            changePercent: newChangePercent,
            high24h: Math.max(asset.high24h, newPrice),
            low24h: Math.min(asset.low24h, newPrice),
          };
        })
      );
    }, 3500);

    return () => clearInterval(interval);
  }, [isLiveUpdating, alerts]);

  // Toast helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Watchlist Toggle
  const handleToggleWatchlist = (symbol: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    if (watchlistSymbols.includes(symbol)) {
      setWatchlistSymbols(watchlistSymbols.filter((s) => s !== symbol));
      showToast(`Removed ${symbol} from Watchlist`);
    } else {
      setWatchlistSymbols([...watchlistSymbols, symbol]);
      showToast(`Added ${symbol} to Watchlist ★`);
    }
  };

  // Create Alert
  const handleAddAlert = (symbol: string, targetPrice: number, condition: 'above' | 'below') => {
    const asset = assets.find((a) => a.symbol === symbol);
    const newAlert: PriceAlert = {
      id: `alert-${Date.now()}`,
      symbol,
      name: asset?.name || symbol,
      targetPrice,
      condition,
      createdAt: 'Just now',
      triggered: false,
    };
    setAlerts([newAlert, ...alerts]);
    showToast(`Alert created for ${symbol} when price is ${condition} $${targetPrice}`);
  };

  const handleRemoveAlert = (id: string) => {
    setAlerts(alerts.filter((a) => a.id !== id));
    showToast('Alert removed');
  };

  // Filtered Assets by Category Tab
  const worldIndices = assets.filter((a) => a.category === 'Indices');
  const usStocks = assets.filter((a) => a.category === 'Stocks');

  // Active Category Assets for Main Category Tab Filtering
  const activeCategoryAssets = assets.filter((a) => {
    if (activeCategoryTab === 'Indices') return a.category === 'Indices';
    if (activeCategoryTab === 'Futures') return a.category === 'Futures';
    if (activeCategoryTab === 'Forex') return a.category === 'Forex';
    if (activeCategoryTab === 'Government bond') return a.category === 'Government bond';
    if (activeCategoryTab === 'Crypto') return a.category === 'Crypto';
    return true;
  });

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen font-sans pb-20 md:pb-0 flex flex-col selection:bg-indigo-600 selection:text-white">
      {/* Toast Alert Banner */}
      {toastMessage && (
        <div className="fixed top-14 right-4 z-50 bg-indigo-600 text-white px-4 py-2.5 rounded-2xl shadow-xl font-semibold text-xs border border-indigo-400/30 animate-bounce flex items-center gap-2">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="ml-2 font-bold cursor-pointer hover:opacity-80">✕</button>
        </div>
      )}

      {/* Main Header */}
      <Header
        activeNavView={activeNavView}
        onSelectView={setActiveNavView}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenGetStarted={() => setIsGetStartedOpen(true)}
        onToggleMobileDrawer={() => setIsMobileDrawerOpen(!isMobileDrawerOpen)}
      />

      {/* Desktop Main Layout */}
      <div className="max-w-7xl w-full mx-auto px-4 md:px-6 md:py-8 flex flex-col md:flex-row gap-6 flex-1">
        {/* Sidebar Drawer */}
        <SideNav
          activeNavView={activeNavView}
          onSelectView={setActiveNavView}
          isOpenMobile={isMobileDrawerOpen}
          onCloseMobile={() => setIsMobileDrawerOpen(false)}
        />

        {/* Content Area */}
        <main className="flex-1 w-full overflow-hidden">
          {/* VIEW: Market Summary (Default Main View) */}
          {activeNavView === 'summary' && (
            <div>
              {/* Title Header with drop-down symbol */}
              <div className="flex items-center justify-between mb-6 mt-3 md:mt-0">
                <div className="flex items-center gap-2 cursor-pointer group">
                  <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">
                    Markets Summary
                  </h1>
                  <span className="material-symbols-outlined text-2xl text-slate-400 group-hover:text-slate-700 transition-colors">
                    expand_more
                  </span>
                </div>

                {/* Live Ticker Toggle */}
                <button
                  onClick={() => setIsLiveUpdating(!isLiveUpdating)}
                  className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                    isLiveUpdating
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                  title="Toggle real-time market data simulation"
                >
                  <span className={`w-2 h-2 rounded-full ${isLiveUpdating ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`} />
                  <span>{isLiveUpdating ? 'Live Feed ON' : 'Live Feed Paused'}</span>
                </button>
              </div>

              {/* Category Selector Tabs matching Bento aesthetic */}
              <div className="overflow-x-auto hide-scrollbar mb-8 -mx-4 px-4 md:mx-0 md:px-0 border-b border-slate-200 pb-px">
                <div className="flex gap-6 w-max">
                  {(['Indices', 'Futures', 'Forex', 'Government bond', 'Crypto'] as MarketCategory[]).map((cat) => {
                    const isActive = activeCategoryTab === cat;
                    return (
                      <button
                        key={cat}
                        onClick={() => setActiveCategoryTab(cat)}
                        className={`pb-3 font-semibold text-sm transition-colors whitespace-nowrap cursor-pointer border-b-2 ${
                          isActive
                            ? 'border-indigo-600 text-indigo-600'
                            : 'border-transparent text-slate-500 hover:text-slate-900'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic View based on Category Tab */}
              {activeCategoryTab === 'Indices' && (
                <>
                  {/* World Indices Bento Grid Cards */}
                  <WorldIndicesSection
                    indices={worldIndices}
                    onSelectAsset={setSelectedAsset}
                    onSeeAllClick={() => setActiveNavView('screener')}
                  />

                  {/* US Stocks Table Section */}
                  <StocksTableSection
                    title="US stocks"
                    flagUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBisuVbD6zhSMEbsC8v4pfgl65t8zGlsBep3FpZiEr1dvA9KkgcfmCFhXwJI_MLrAFRirkWXPulANUeDSZC0Dr7kMRbRfi6ZFoTMzmsKSoXLhvvQnboSMwzOiAqoPBjLLQECUDN3ivRdNs8ceJ6FqyX_edeyhH1ZAeszYjTMOfhyoOTHxdqaAonMEKybFgTFghLyRYWyOmh8vBf1_rpVdOPeACIx3hlHzpsQVcvf_eA49KMUa2hKNwURA"
                    stocks={usStocks}
                    onSelectAsset={setSelectedAsset}
                    watchlistSymbols={watchlistSymbols}
                    onToggleWatchlist={handleToggleWatchlist}
                    onSeeAllClick={() => setActiveNavView('screener')}
                  />
                </>
              )}

              {activeCategoryTab !== 'Indices' && (
                <StocksTableSection
                  title={`${activeCategoryTab} Markets`}
                  stocks={activeCategoryAssets}
                  onSelectAsset={setSelectedAsset}
                  watchlistSymbols={watchlistSymbols}
                  onToggleWatchlist={handleToggleWatchlist}
                  onSeeAllClick={() => setActiveNavView('screener')}
                />
              )}
            </div>
          )}

          {/* VIEW: Economic Calendar */}
          {activeNavView === 'calendar' && (
            <EconomicCalendarView events={ECONOMIC_EVENTS} />
          )}

          {/* VIEW: News Feed */}
          {activeNavView === 'news' && (
            <NewsFeedView
              articles={NEWS_ARTICLES}
              onSelectTicker={(sym) => {
                const found = assets.find((a) => a.symbol === sym);
                if (found) setSelectedAsset(found);
              }}
            />
          )}

          {/* VIEW: Screener */}
          {activeNavView === 'screener' && (
            <ScreenerView
              assets={assets}
              onSelectAsset={setSelectedAsset}
              watchlistSymbols={watchlistSymbols}
              onToggleWatchlist={handleToggleWatchlist}
            />
          )}

          {/* VIEW: Alerts */}
          {activeNavView === 'alerts' && (
            <AlertsView
              alerts={alerts}
              assets={assets}
              onAddAlert={handleAddAlert}
              onRemoveAlert={handleRemoveAlert}
            />
          )}

          {/* VIEW: Watchlist */}
          {activeNavView === 'watchlist' && (
            <WatchlistView
              assets={assets}
              watchlistSymbols={watchlistSymbols}
              onSelectAsset={setSelectedAsset}
              onToggleWatchlist={handleToggleWatchlist}
            />
          )}

          {/* VIEW: Stocks Specific Category */}
          {activeNavView === 'stocks' && (
            <StocksTableSection
              title="US Stocks Market"
              flagUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBisuVbD6zhSMEbsC8v4pfgl65t8zGlsBep3FpZiEr1dvA9KkgcfmCFhXwJI_MLrAFRirkWXPulANUeDSZC0Dr7kMRbRfi6ZFoTMzmsKSoXLhvvQnboSMwzOiAqoPBjLLQECUDN3ivRdNs8ceJ6FqyX_edeyhH1ZAeszYjTMOfhyoOTHxdqaAonMEKybFgTFghLyRYWyOmh8vBf1_rpVdOPeACIx3hlHzpsQVcvf_eA49KMUa2hKNwURA"
              stocks={usStocks}
              onSelectAsset={setSelectedAsset}
              watchlistSymbols={watchlistSymbols}
              onToggleWatchlist={handleToggleWatchlist}
              onSeeAllClick={() => setActiveNavView('screener')}
            />
          )}

          {/* VIEW: Crypto Specific Category */}
          {activeNavView === 'crypto' && (
            <StocksTableSection
              title="Cryptocurrency Markets"
              stocks={assets.filter((a) => a.category === 'Crypto')}
              onSelectAsset={setSelectedAsset}
              watchlistSymbols={watchlistSymbols}
              onToggleWatchlist={handleToggleWatchlist}
            />
          )}

          {/* VIEW: Forex Specific Category */}
          {activeNavView === 'forex' && (
            <StocksTableSection
              title="Foreign Exchange Markets"
              stocks={assets.filter((a) => a.category === 'Forex')}
              onSelectAsset={setSelectedAsset}
              watchlistSymbols={watchlistSymbols}
              onToggleWatchlist={handleToggleWatchlist}
            />
          )}
        </main>
      </div>

      {/* Bottom Navigation for Mobile */}
      <BottomNav
        activeNavView={activeNavView}
        onSelectView={setActiveNavView}
      />

      {/* Modals */}
      <AssetDetailModal
        asset={selectedAsset}
        onClose={() => setSelectedAsset(null)}
        isWatchlisted={selectedAsset ? watchlistSymbols.includes(selectedAsset.symbol) : false}
        onToggleWatchlist={(sym) => handleToggleWatchlist(sym)}
        onCreateAlert={(sym, price) => handleAddAlert(sym, price, 'above')}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        assets={assets}
        onSelectAsset={setSelectedAsset}
      />

      <GetStartedModal
        isOpen={isGetStartedOpen}
        onClose={() => setIsGetStartedOpen(false)}
      />
    </div>
  );
}
