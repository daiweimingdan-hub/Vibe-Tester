import React from 'react';
import { MarketAsset } from '../types';

interface WorldIndicesSectionProps {
  indices: MarketAsset[];
  onSelectAsset: (asset: MarketAsset) => void;
  onSeeAllClick?: () => void;
}

export const WorldIndicesSection: React.FC<WorldIndicesSectionProps> = ({
  indices,
  onSelectAsset,
  onSeeAllClick,
}) => {
  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <h2 
          onClick={onSeeAllClick}
          className="text-xl font-extrabold text-slate-900 flex items-center gap-1 cursor-pointer hover:text-indigo-600 transition-colors"
        >
          World Indices
          <span className="material-symbols-outlined text-xl">chevron_right</span>
        </h2>
      </div>

      <div className="flex overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 pb-4 -mx-4 px-4 md:mx-0 md:px-0 hide-scrollbar snap-x snap-mandatory">
        {indices.map((indexItem) => {
          const isUp = indexItem.change >= 0;
          const strokeColor = isUp ? '#10b981' : '#ef4444';
          const gradientId = `gradient-${indexItem.symbol}`;

          // Normalize sparkline points to fit in 100x30 SVG box
          const minVal = Math.min(...indexItem.sparklinePoints);
          const maxVal = Math.max(...indexItem.sparklinePoints);
          const range = maxVal - minVal || 1;
          const normalizedPoints = indexItem.sparklinePoints.map((val, idx) => {
            const x = (idx / (indexItem.sparklinePoints.length - 1)) * 100;
            const y = 28 - ((val - minVal) / range) * 24;
            return `${x},${y}`;
          });
          const pathD = `M ${normalizedPoints.join(' L ')}`;
          const areaD = `M 0,30 L ${normalizedPoints.join(' L ')} L 100,30 Z`;

          return (
            <div
              key={indexItem.symbol}
              onClick={() => onSelectAsset(indexItem)}
              className="bg-white border border-slate-200/90 rounded-3xl p-5 min-w-[280px] md:min-w-0 flex flex-col snap-center relative overflow-hidden group cursor-pointer hover:shadow-md hover:border-slate-300 transition-all"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-xs shadow-xs border border-slate-100"
                    style={{ backgroundColor: indexItem.badgeBg, color: indexItem.badgeColor }}
                  >
                    {indexItem.badgeText}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm leading-tight group-hover:text-indigo-600 transition-colors">{indexItem.name}</h3>
                    <p className="text-slate-500 text-xs mt-0.5">{indexItem.region}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-data-mono text-sm font-bold text-slate-900">
                    {indexItem.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </div>
                  <div 
                    className={`font-data-mono text-xs font-semibold px-2 py-0.5 rounded-full inline-block mt-1 ${
                      isUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                    }`}
                  >
                    {isUp ? '+' : ''}{indexItem.changePercent.toFixed(2)}%
                  </div>
                </div>
              </div>

              {/* Sparkline chart SVG */}
              <div className="mt-auto h-14 w-full opacity-80 group-hover:opacity-100 transition-opacity pt-2">
                <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={strokeColor} stopOpacity="0.2" />
                      <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  <path d={areaD} fill={`url(#${gradientId})`} />
                  <path 
                    d={pathD} 
                    fill="none" 
                    stroke={strokeColor} 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                  />
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
