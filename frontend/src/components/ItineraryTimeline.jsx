import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sun, Sunset, Sunrise, Clock, MapPin, 
  DollarSign, Compass, Info, BedDouble, ArrowRight 
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export default function ItineraryTimeline({ itinerary = [] }) {
  if (!itinerary || itinerary.length === 0) {
    return (
      <div className="text-center py-12 text-slate-400 bg-slate-900/50 rounded-2xl border border-slate-800">
        No itinerary items generated. Use the planner to create your custom day-by-day plan.
      </div>
    );
  }

  const getSlotIcon = (slotName) => {
    const s = (slotName || '').toLowerCase();
    if (s.includes('morning')) return <Sunrise className="w-4 h-4 text-amber-400" />;
    if (s.includes('afternoon')) return <Sun className="w-4 h-4 text-orange-400" />;
    return <Sunset className="w-4 h-4 text-rose-400" />;
  };

  const getSlotBg = (slotName) => {
    const s = (slotName || '').toLowerCase();
    if (s.includes('morning')) return 'border-l-amber-500 bg-amber-500/5';
    if (s.includes('afternoon')) return 'border-l-orange-500 bg-orange-500/5';
    return 'border-l-rose-500 bg-rose-500/5';
  };

  return (
    <div className="space-y-8">
      {itinerary.map((day) => (
        <div 
          key={day.day_number}
          className="glass-card rounded-3xl p-5 sm:p-7 border border-slate-800 relative overflow-hidden shadow-xl animate-in fade-in"
        >
          {/* Day Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-slate-800 gap-3">
            <div>
              <div className="flex items-center space-x-2.5">
                <span className="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-lg uppercase tracking-wider">
                  Day {day.day_number}
                </span>
                <span className="text-xs font-semibold text-slate-400 bg-slate-800/80 px-2.5 py-0.5 rounded-md">
                  {day.theme}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mt-1.5">{day.title}</h3>
              <p className="text-xs text-amber-400/90 flex items-center space-x-1 mt-0.5">
                <Compass className="w-3.5 h-3.5 shrink-0" />
                <span>Route: {day.route_summary}</span>
              </p>
            </div>

            <div className="text-left sm:text-right bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-800 shrink-0">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Est. Day Cost</span>
              <span className="text-base font-extrabold text-amber-400">
                {formatCurrency(day.day_estimated_expense_inr)}
              </span>
            </div>
          </div>

          {/* 3 Slots: Morning, Afternoon, Evening */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[day.morning, day.afternoon, day.evening].map((slot, idx) => {
              if (!slot) return null;
              return (
                <div
                  key={idx}
                  className={"rounded-2xl p-4 border border-slate-800 border-l-4 " + getSlotBg(slot.time_slot) + " flex flex-col justify-between space-y-3"}
                >
                  <div className="space-y-2">
                    {/* Slot Header */}
                    <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                      <div className="flex items-center space-x-1.5">
                        {getSlotIcon(slot.time_slot)}
                        <span>{(slot.time_slot || '').split('(')[0]}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-normal">
                        {slot.suggested_duration}
                      </span>
                    </div>

                    {/* Destination & District */}
                    <div>
                      <Link 
                        to={'/destination/' + slot.destination_slug}
                        className="font-bold text-sm text-white hover:text-amber-400 transition-colors line-clamp-1 flex items-center space-x-1 group"
                      >
                        <span>{slot.destination_name}</span>
                        <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-amber-400" />
                      </Link>
                      <div className="flex items-center space-x-1 text-[11px] text-slate-400 mt-0.5">
                        <MapPin className="w-3 h-3 text-amber-500" />
                        <span>{slot.district}</span>
                      </div>
                    </div>

                    {/* Activity */}
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {slot.activity}
                    </p>
                  </div>

                  {/* Slot Footer: Travel Time & Cost */}
                  <div className="pt-2.5 border-t border-slate-800/80 space-y-1 text-[11px]">
                    <div className="flex items-center justify-between text-slate-400">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-slate-500" />
                        <span>{slot.travel_time}</span>
                      </span>
                      <span className="font-bold text-amber-400">
                        {formatCurrency(slot.estimated_expense_inr)}
                      </span>
                    </div>
                    {slot.tips && (
                      <div className="text-[10px] text-slate-400 italic bg-slate-950/40 p-1.5 rounded flex items-start space-x-1">
                        <Info className="w-3 h-3 text-amber-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{slot.tips}</span>
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

          {/* Stay Recommendation Footer */}
          {day.stay_recommendation && (
            <div className="mt-5 bg-slate-900/80 border border-slate-800 p-3.5 rounded-2xl flex items-center space-x-3 text-xs text-slate-300">
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
                <BedDouble className="w-4 h-4" />
              </div>
              <div>
                <span className="text-slate-200 font-semibold">Night Stay & Hospitality: </span>
                <span className="text-slate-400">{day.stay_recommendation}</span>
              </div>
            </div>
          )}

        </div>
      ))}
    </div>
  );
}
