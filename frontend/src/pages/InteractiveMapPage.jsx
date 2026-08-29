import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Map, MapPin, Filter, Star, ExternalLink, 
  ArrowRight, Sparkles, Navigation 
} from 'lucide-react';
import { api } from '../api/client';
import MapView from '../components/MapView';
import { formatCurrency, getCategoryBadgeColor } from '../utils/formatters';

export default function InteractiveMapPage() {
  const [destinations, setDestinations] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSlug, setSelectedSlug] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMapData();
  }, []);

  const loadMapData = async () => {
    try {
      setLoading(true);
      const [dests, cats] = await Promise.all([
        api.getDestinations(),
        api.getCategories()
      ]);
      setDestinations(dests);
      setCategories(['All', ...cats]);
    } catch (err) {
      console.error('Failed to load map data', err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = selectedCategory === 'All' 
    ? destinations 
    : destinations.filter(d => (d.categories || '').includes(selectedCategory));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">Geographic Discovery</span>
          <h1 className="text-3xl font-extrabold text-white font-serif">
            Karnataka Interactive Tourism Map
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Visual map of all 12 field study destinations spanning Tumakuru, Chikkaballapura, Hassan, Ramanagara, and Uttara Kannada.
          </p>
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none text-xs">
        <span className="text-slate-400 font-semibold shrink-0 pr-1">Filter Category:</span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`shrink-0 px-3 py-1.5 rounded-xl font-medium transition-all ${
              selectedCategory === cat
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Map + Side Selector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Map View (8 Cols) */}
        <div className="lg:col-span-8">
          <MapView
            destinations={filtered}
            selectedSlug={selectedSlug}
            height="600px"
          />
        </div>

        {/* Right Location Cards (4 Cols) */}
        <div className="lg:col-span-4 space-y-3 max-h-[600px] overflow-y-auto pr-1 text-xs">
          <div className="text-xs font-bold text-slate-400 pb-1 flex justify-between items-center">
            <span>Matching Places ({filtered.length})</span>
            <span className="text-[11px] text-amber-400">Click to focus pin</span>
          </div>

          {filtered.map((d) => (
            <div
              key={d.slug}
              onClick={() => setSelectedSlug(d.slug)}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center space-x-3 ${
                selectedSlug === d.slug
                  ? 'bg-amber-500/20 border-amber-400 text-white shadow-lg'
                  : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <img
                src={d.hero_image}
                alt={d.name}
                className="w-14 h-14 rounded-xl object-cover shrink-0 bg-slate-800"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-amber-400 font-bold uppercase truncate">{d.district}</span>
                  <span className="text-[10px] text-slate-400 font-semibold">{d.distance_from_bengaluru_km} km</span>
                </div>
                <h4 className="font-bold text-sm text-white truncate mt-0.5">{d.name}</h4>
                <div className="flex items-center justify-between mt-1 text-[11px]">
                  <span className="text-amber-300 font-semibold">{formatCurrency(d.approx_budget_inr)}</span>
                  <Link
                    to={'/destination/' + d.slug}
                    onClick={(e) => e.stopPropagation()}
                    className="text-slate-400 hover:text-amber-400 flex items-center space-x-0.5"
                  >
                    <span>Guide</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
