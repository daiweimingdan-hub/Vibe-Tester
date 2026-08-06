import React, { useState } from 'react';
import { NewsArticle } from '../types';

interface NewsFeedViewProps {
  articles: NewsArticle[];
  onSelectTicker?: (symbol: string) => void;
}

export const NewsFeedView: React.FC<NewsFeedViewProps> = ({ articles, onSelectTicker }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Stocks', 'Indices', 'Crypto', 'Futures'];

  const filtered = selectedCategory === 'All' 
    ? articles 
    : articles.filter((a) => a.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="material-symbols-outlined text-indigo-600">article</span>
            Financial News Feed
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Breaking market news, analysis, and ticker intelligence.
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-2xl text-xs font-bold cursor-pointer transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((item) => (
          <div 
            key={item.id} 
            className="bg-white border border-slate-200/90 rounded-3xl p-6 flex flex-col justify-between hover:shadow-md hover:border-slate-300 transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-indigo-600">{item.source}</span>
                  <span className="text-xs text-slate-400">• {item.timeAgo}</span>
                </div>
                {item.tickerSymbol && (
                  <button 
                    onClick={() => onSelectTicker?.(item.tickerSymbol!)}
                    className="text-xs font-data-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors cursor-pointer"
                  >
                    ${item.tickerSymbol}
                  </button>
                )}
              </div>

              <h2 className="text-base font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors cursor-pointer leading-snug mb-2">
                {item.title}
              </h2>

              <p className="text-xs text-slate-600 leading-relaxed mb-5">
                {item.snippet}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
              <span className="text-slate-400 font-medium">{item.readTime}</span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                item.sentiment === 'bullish' 
                  ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' 
                  : item.sentiment === 'bearish'
                  ? 'bg-rose-50 text-rose-600 border border-rose-200'
                  : 'bg-slate-100 text-slate-600 border border-slate-200'
              }`}>
                {item.sentiment}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
