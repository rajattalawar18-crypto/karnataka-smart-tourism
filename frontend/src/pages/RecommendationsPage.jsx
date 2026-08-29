import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, Award, MapPin, DollarSign, Calendar, 
  ArrowRight, ShieldCheck, CheckCircle2, Sliders 
} from 'lucide-react';
import { api } from '../api/client';
import { formatCurrency, getCategoryBadgeColor } from '../utils/formatters';

export default function RecommendationsPage() {
  const [interest, setInterest] = useState('Adventure');
  const [days, setDays] = useState(2);
  const [budget, setBudget] = useState(4000);
  const [startingLocation, setStartingLocation] = useState('Bengaluru');
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecommendations();
  }, [interest, days, budget, startingLocation]);

  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      const data = await api.getRecommendations({
        interest,
        days: Number(days),
        budget: Number(budget),
        starting_location: startingLocation
      });
      setRecommendations(data);
    } catch (err) {
      console.error('Failed to load recommendations', err);
    } finally {
      setLoading(false);
    }
  };

  const interests = ['Adventure', 'Nature', 'Heritage', 'Spiritual', 'Wellness', 'Beach & Coastal', 'Family', 'All'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 px-3.5 py-1 rounded-full text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Transparent Algorithmic Scoring</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
          Smart Recommendation Engine
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Our multi-criteria ranking engine calculates destination match scores based on category alignment, geographic clustering, trip duration feasibility, and budget limits.
        </p>
      </div>

      {/* Interactive Controls Bar */}
      <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-5 max-w-4xl mx-auto">
        
        {/* Interest Buttons */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-300 block">Select Travel Interest:</span>
          <div className="flex flex-wrap gap-2">
            {interests.map((item) => (
              <button
                key={item}
                onClick={() => setInterest(item)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  interest === item
                    ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                    : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Days & Budget Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-800/80 text-xs">
          
          <div className="space-y-1.5">
            <label className="font-semibold text-slate-300">Duration:</label>
            <select
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-amber-400"
            >
              <option value={1}>1 Day (Short Outing)</option>
              <option value={2}>2 Days (Weekend Trip)</option>
              <option value={3}>3 Days (Long Weekend)</option>
              <option value={5}>5 Days (Extended Circuit)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-300">Budget Limit:</label>
            <select
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-amber-400"
            >
              <option value={1500}>₹1,500 (Economy)</option>
              <option value={3500}>₹3,500 (Standard)</option>
              <option value={6000}>₹6,000 (Comfort)</option>
              <option value={12000}>₹12,000+ (Premium)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-semibold text-slate-300">Start Hub:</label>
            <select
              value={startingLocation}
              onChange={(e) => setStartingLocation(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-amber-400"
            >
              <option value="Bengaluru">Bengaluru</option>
              <option value="Mysuru">Mysuru</option>
              <option value="Hubballi">Hubballi</option>
              <option value="Tumakuru">Tumakuru</option>
            </select>
          </div>

        </div>
      </div>

      {/* Recommendation Results List */}
      <div className="space-y-4 max-w-4xl mx-auto">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">
            Ranked Recommendations ({recommendations.length})
          </h2>
          <span className="text-xs text-slate-400">Sorted by algorithmic fitness score</span>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-32 bg-slate-900 rounded-3xl animate-pulse border border-slate-800"></div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {recommendations.map((item, idx) => {
              const d = item.destination;
              const categories = (d.categories || '').split(',').map(c => c.trim()).filter(Boolean);

              return (
                <div
                  key={d.id || d.slug}
                  className="glass-card p-5 sm:p-6 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between group"
                >
                  {/* Left: Thumbnail & Main Info */}
                  <div className="flex items-start space-x-4 flex-1">
                    <img
                      src={d.hero_image}
                      alt={d.name}
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover shrink-0 bg-slate-800"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80';
                      }}
                    />

                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider bg-amber-500/10 px-2 py-0.5 rounded">
                          #{idx + 1} • {d.district}
                        </span>
                        {categories.slice(0, 2).map((c, i) => (
                          <span key={i} className={`text-[10px] px-2 py-0.5 rounded border ${getCategoryBadgeColor(c)}`}>
                            {c}
                          </span>
                        ))}
                      </div>

                      <Link to={'/destination/' + d.slug}>
                        <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                          {d.name}
                        </h3>
                      </Link>

                      <p className="text-xs text-slate-300 line-clamp-1">
                        {d.short_description}
                      </p>

                      {/* Match Reasons */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {(item.match_reasons || []).map((reason, rIdx) => (
                          <span key={rIdx} className="text-[10px] text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded flex items-center space-x-1">
                            <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" />
                            <span>{reason}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Score & CTA */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-800 gap-3 shrink-0">
                    <div className="text-left sm:text-right">
                      <div className="inline-flex items-center space-x-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-extrabold text-xs px-2.5 py-1 rounded-xl shadow-md">
                        <Award className="w-3.5 h-3.5" />
                        <span>{item.score}% Match</span>
                      </div>
                      <span className="text-[11px] text-slate-400 block mt-1 font-semibold">
                        {formatCurrency(d.approx_budget_inr)} • {d.distance_from_bengaluru_km} km
                      </span>
                    </div>

                    <Link
                      to={'/destination/' + d.slug}
                      className="bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all border border-slate-700 flex items-center space-x-1 shadow-sm"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
