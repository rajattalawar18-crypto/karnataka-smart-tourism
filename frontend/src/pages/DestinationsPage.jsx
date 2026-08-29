import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Search, Filter, SlidersHorizontal, MapPin, 
  Sparkles, Grid, Map, RotateCcw, DollarSign, Navigation 
} from 'lucide-react';
import { api } from '../api/client';
import DestinationCard from '../components/DestinationCard';
import MapView from '../components/MapView';
import { formatCurrency } from '../utils/formatters';

export default function DestinationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [destinations, setDestinations] = useState([]);
  const [categories, setCategories] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters state
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [selectedDistrict, setSelectedDistrict] = useState(searchParams.get('district') || 'All');
  const [maxBudget, setMaxBudget] = useState(5000);
  const [maxDistance, setMaxDistance] = useState(500);
  const [sortBy, setSortBy] = useState('popular');
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    loadFiltersMetadata();
  }, []);

  useEffect(() => {
    fetchDestinations();
  }, [searchQuery, selectedCategory, selectedDistrict, maxBudget, maxDistance, sortBy]);

  const loadFiltersMetadata = async () => {
    try {
      const [cats, dists] = await Promise.all([
        api.getCategories(),
        api.getDistricts()
      ]);
      setCategories(['All', ...cats]);
      setDistricts(['All', ...dists]);
    } catch (err) {
      console.error('Failed to load filter metadata', err);
    }
  };

  const fetchDestinations = async () => {
    try {
      setLoading(true);
      const data = await api.getDestinations({
        q: searchQuery,
        category: selectedCategory,
        district: selectedDistrict,
        max_budget: maxBudget < 5000 ? maxBudget : undefined,
        max_distance: maxDistance < 500 ? maxDistance : undefined,
        sort_by: sortBy
      });
      setDestinations(data);
    } catch (err) {
      console.error('Failed to fetch destinations', err);
    } finally {
      setLoading(false);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedDistrict('All');
    setMaxBudget(5000);
    setMaxDistance(500);
    setSortBy('popular');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">Discover Karnataka</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
            Karnataka Destination Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
            Explore all 12 verified student field study destinations. Filter by budget, travel distance from Bengaluru, and tourism categories.
          </p>
        </div>

        {/* View Switcher: Grid vs Map */}
        <div className="flex items-center space-x-2 bg-slate-900 p-1 rounded-xl border border-slate-800 self-start md:self-auto">
          <button
            onClick={() => setViewMode('grid')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'grid'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>Grid View</span>
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'map'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Map className="w-3.5 h-3.5" />
            <span>Map View</span>
          </button>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="glass-card p-4 sm:p-6 rounded-3xl border border-slate-800 space-y-4">
        
        {/* Search Input & Sort row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by place, district, activity (e.g. Adventure, Temple, Trekking)..."
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl py-2.5 pl-10 pr-4 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl py-2.5 px-3 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-400"
            >
              <option value="All">All Districts (Karnataka)</option>
              {districts.filter(d => d !== 'All').map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl py-2.5 px-3 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-400"
            >
              <option value="popular">Sort by: Most Popular</option>
              <option value="nearest">Sort by: Nearest to Bengaluru</option>
              <option value="budget_asc">Sort by: Budget (Low to High)</option>
              <option value="budget_desc">Sort by: Budget (High to Low)</option>
              <option value="rating">Sort by: Highest Rating</option>
              <option value="name">Sort by: Alphabetical (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 pt-1 scrollbar-none text-xs">
          <span className="text-slate-400 font-semibold shrink-0 pr-2">Category:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 px-3 py-1.5 rounded-xl font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'bg-slate-950/80 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sliders: Budget & Distance */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800/80 text-xs">
          {/* Budget Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-slate-300 font-medium">
              <span>Max Approx. Budget:</span>
              <span className="text-amber-400 font-bold">
                {maxBudget >= 5000 ? 'Any Budget (₹5000+)' : formatCurrency(maxBudget)}
              </span>
            </div>
            <input
              type="range"
              min="300"
              max="5000"
              step="200"
              value={maxBudget}
              onChange={(e) => setMaxBudget(Number(e.target.value))}
              className="w-full accent-amber-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
            />
          </div>

          {/* Distance Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-slate-300 font-medium">
              <span>Max Distance from Bengaluru:</span>
              <span className="text-amber-400 font-bold">
                {maxDistance >= 500 ? 'All Karnataka (500+ km)' : `${maxDistance} km`}
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="500"
              step="20"
              value={maxDistance}
              onChange={(e) => setMaxDistance(Number(e.target.value))}
              className="w-full accent-amber-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
            />
          </div>
        </div>

        {/* Filter Summary & Reset */}
        <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
          <span>Showing <strong className="text-white">{destinations.length}</strong> matching destinations</span>
          <button
            onClick={handleResetFilters}
            className="flex items-center space-x-1 text-slate-400 hover:text-amber-400 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Filters</span>
          </button>
        </div>

      </div>

      {/* Main Results View */}
      {viewMode === 'map' ? (
        <div className="space-y-4 animate-in fade-in">
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 text-xs text-slate-300 flex items-center space-x-2">
            <Navigation className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Displaying {destinations.length} locations on the interactive Karnataka state map. Click on any marker to inspect budget & direct routing.</span>
          </div>
          <MapView destinations={destinations} height="600px" />
        </div>
      ) : (
        <div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-80 bg-slate-900 rounded-2xl animate-pulse border border-slate-800"></div>
              ))}
            </div>
          ) : destinations.length === 0 ? (
            <div className="text-center py-16 bg-slate-900/50 rounded-3xl border border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-400 mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">No destinations match your filters</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Try broadening your budget, increasing distance range, or resetting your category filters.
              </p>
              <button
                onClick={handleResetFilters}
                className="bg-amber-500 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-amber-400 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {destinations.map((dest) => (
                <DestinationCard key={dest.id || dest.slug} destination={dest} />
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
