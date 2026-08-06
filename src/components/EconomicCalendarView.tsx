import React, { useState } from 'react';
import { EconomicEvent } from '../types';

interface EconomicCalendarViewProps {
  events: EconomicEvent[];
}

export const EconomicCalendarView: React.FC<EconomicCalendarViewProps> = ({ events }) => {
  const [importanceFilter, setImportanceFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  const filteredEvents = events.filter((e) => {
    if (importanceFilter === 'all') return true;
    return e.importance === importanceFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <span className="material-symbols-outlined text-indigo-600">calendar_today</span>
            Economic Calendar
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time tracking of global macroeconomic indicators and central bank announcements.
          </p>
        </div>

        {/* Importance Filter */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl border border-slate-200">
          {(['all', 'high', 'medium', 'low'] as const).map((imp) => (
            <button
              key={imp}
              onClick={() => setImportanceFilter(imp)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize cursor-pointer transition-all ${
                importanceFilter === imp 
                  ? 'bg-indigo-600 text-white shadow-xs' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {imp}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-5">Time</th>
                <th className="py-3.5 px-5">Country</th>
                <th className="py-3.5 px-5">Event</th>
                <th className="py-3.5 px-5 text-center">Impact</th>
                <th className="py-3.5 px-5 text-right">Actual</th>
                <th className="py-3.5 px-5 text-right">Forecast</th>
                <th className="py-3.5 px-5 text-right">Previous</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEvents.map((evt) => (
                <tr key={evt.id} className="hover:bg-slate-50/90 transition-colors h-14 text-sm">
                  <td className="py-2.5 px-5 font-data-mono text-xs text-slate-600 font-semibold whitespace-nowrap">
                    {evt.time}
                  </td>
                  <td className="py-2.5 px-5">
                    <div className="flex items-center gap-2">
                      <img src={evt.flagUrl} alt={evt.country} className="w-5 h-5 rounded-full object-cover border border-slate-200" />
                      <span className="text-xs font-bold text-slate-800">{evt.country}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-5 font-bold text-slate-900">
                    {evt.title}
                  </td>
                  <td className="py-2.5 px-5 text-center">
                    <span className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase ${
                      evt.importance === 'high' 
                        ? 'bg-rose-50 text-rose-600 border border-rose-200' 
                        : evt.importance === 'medium'
                        ? 'bg-amber-50 text-amber-600 border border-amber-200'
                        : 'bg-indigo-50 text-indigo-600 border border-indigo-200'
                    }`}>
                      {evt.importance}
                    </span>
                  </td>
                  <td className="py-2.5 px-5 text-right font-data-mono font-bold text-emerald-600">
                    {evt.actual || '—'}
                  </td>
                  <td className="py-2.5 px-5 text-right font-data-mono text-xs text-slate-500 font-medium">
                    {evt.forecast || '—'}
                  </td>
                  <td className="py-2.5 px-5 text-right font-data-mono text-xs text-slate-400">
                    {evt.previous || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
