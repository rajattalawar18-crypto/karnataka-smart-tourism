import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Bookmark, Trash2, Plus, Calendar, DollarSign, 
  MapPin, Clock, ArrowRight, Share2, Sparkles, Printer, Check 
} from 'lucide-react';
import { api } from '../api/client';
import { formatCurrency } from '../utils/formatters';
import { getSavedTripsLocal, saveTripLocal, deleteTripLocal } from '../utils/storage';

export default function MyTripsPage() {
  const [trips, setTrips] = useState([]);
  const [allDestinations, setAllDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [createModalOpen, setCreateModalOpen] = useState(false);

  // New Custom Trip state
  const [newTitle, setNewTitle] = useState('My Karnataka Custom Circuit');
  const [newStartingLocation, setNewStartingLocation] = useState('Bengaluru');
  const [newDays, setNewDays] = useState(2);
  const [newInterest, setNewInterest] = useState('Adventure');
  const [selectedDestSlugs, setSelectedDestSlugs] = useState([]);

  useEffect(() => {
    loadTripsAndDestinations();
  }, []);

  const loadTripsAndDestinations = async () => {
    try {
      setLoading(true);
      const [destsData, apiTrips] = await Promise.all([
        api.getDestinations(),
        api.getTrips().catch(() => [])
      ]);
      setAllDestinations(destsData);

      const localTrips = getSavedTripsLocal();
      const combined = [...localTrips];
      for (const t of apiTrips) {
        if (!combined.some(c => c.id === t.id)) {
          combined.push(t);
        }
      }
      setTrips(combined);
    } catch (err) {
      console.error('Failed to load trips', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTrip = async (id) => {
    try {
      deleteTripLocal(id);
      try {
        await api.deleteTrip(id);
      } catch (e) {}
      setTrips(trips.filter(t => t.id !== id));
    } catch (e) {
      console.error('Failed to delete trip', e);
    }
  };

  const handleCreateCustomTrip = (e) => {
    e.preventDefault();
    if (selectedDestSlugs.length === 0) {
      alert('Please select at least one destination for your trip.');
      return;
    }

    const matchedDests = allDestinations.filter(d => selectedDestSlugs.includes(d.slug));
    const totalEst = matchedDests.reduce((acc, d) => acc + (d.approx_budget_inr || 800), 0);

    const newTrip = {
      id: Date.now(),
      title: newTitle,
      traveler_name: 'Karnataka Explorer',
      starting_location: newStartingLocation,
      total_days: newDays,
      approx_budget: totalEst,
      interest: newInterest,
      travel_style: 'Standard',
      destinations_list: selectedDestSlugs,
      itinerary_data: matchedDests.map((d, i) => ({
        day_number: (i % newDays) + 1,
        title: `Explore ${d.name}`,
        theme: d.district,
        route_summary: `${newStartingLocation} ➔ ${d.name}`,
        morning: {
          time_slot: 'Morning',
          destination_name: d.name,
          destination_slug: d.slug,
          district: d.district,
          activity: `Travel and explore key highlights of ${d.name}.`,
          suggested_duration: d.suggested_duration,
          estimated_expense_inr: Math.round(d.approx_budget_inr * 0.5),
          travel_time: '1 - 2 hrs',
          distance_km: d.distance_from_bengaluru_km,
          tips: d.safety_tips?.[0] || 'Start early.'
        },
        afternoon: {
          time_slot: 'Afternoon',
          destination_name: d.name,
          destination_slug: d.slug,
          district: d.district,
          activity: `Explore ${d.major_attractions?.[0] || 'attractions'} and enjoy regional lunch.`,
          suggested_duration: '2 - 3 Hours',
          estimated_expense_inr: Math.round(d.approx_budget_inr * 0.35),
          travel_time: 'Local',
          distance_km: 10,
          tips: 'Try local specialties.'
        },
        evening: {
          time_slot: 'Evening',
          destination_name: d.name,
          destination_slug: d.slug,
          district: d.district,
          activity: 'Sunset viewpoints and return / rest.',
          suggested_duration: '2 Hours',
          estimated_expense_inr: Math.round(d.approx_budget_inr * 0.15),
          travel_time: '1 hr',
          distance_km: 15,
          tips: 'Preserve cleanliness.'
        },
        day_estimated_expense_inr: d.approx_budget_inr,
        stay_recommendation: 'Standard certified homestay / hotel.'
      }))
    };

    saveTripLocal(newTrip);
    api.saveTrip(newTrip).catch(() => {});
    setTrips([newTrip, ...trips]);
    setCreateModalOpen(false);
    setSelectedDestSlugs([]);
  };

  const toggleSelectDest = (slug) => {
    if (selectedDestSlugs.includes(slug)) {
      setSelectedDestSlugs(selectedDestSlugs.filter(s => s !== slug));
    } else {
      setSelectedDestSlugs([...selectedDestSlugs, slug]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">Trip Saver & Manager</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
            My Karnataka Trips
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
            Manage your saved generated itineraries or craft custom destination lists with automatic budget and day accumulation.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setCreateModalOpen(true)}
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-1.5 transition-all shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Create Custom Trip</span>
          </button>
          <Link
            to="/planner"
            className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl border border-slate-700 transition-colors flex items-center space-x-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>AI Trip Planner</span>
          </Link>
        </div>
      </div>

      {/* Trips List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2].map(i => (
            <div key={i} className="h-64 bg-slate-900 rounded-3xl animate-pulse border border-slate-800"></div>
          ))}
        </div>
      ) : trips.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/50 rounded-3xl border border-slate-800 space-y-4 max-w-2xl mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto">
            <Bookmark className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">No Saved Trips Yet</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Use our Smart Trip Planner to generate a custom itinerary or create a manual trip by picking destinations.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link to="/planner" className="bg-amber-500 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-amber-400 transition-colors">
              Generate with AI Planner
            </Link>
            <button onClick={() => setCreateModalOpen(true)} className="bg-slate-800 text-slate-200 font-bold text-xs px-5 py-2.5 rounded-xl border border-slate-700 hover:bg-slate-700 transition-colors">
              Create Manually
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {trips.map((trip) => {
            const destList = Array.isArray(trip.destinations_list) ? trip.destinations_list : [];

            return (
              <div
                key={trip.id}
                className="glass-card p-6 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-5 relative group"
              >
                <div className="space-y-3">
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center space-x-2 text-[10px] font-bold text-amber-400 uppercase tracking-wider mb-1">
                        <span>{trip.starting_location || 'Bengaluru'} Start</span>
                        <span>•</span>
                        <span>{trip.interest || 'Adventure'}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                        {trip.title}
                      </h3>
                    </div>

                    <button
                      onClick={() => handleDeleteTrip(trip.id)}
                      title="Delete Trip"
                      className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Badges: Days, Est Budget */}
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="bg-slate-900 px-3 py-1 rounded-xl border border-slate-800 text-slate-300 font-semibold flex items-center space-x-1">
                      <Calendar className="w-3 h-3 text-amber-400" />
                      <span>{trip.total_days} {trip.total_days === 1 ? 'Day' : 'Days'}</span>
                    </span>
                    <span className="bg-slate-900 px-3 py-1 rounded-xl border border-slate-800 text-amber-400 font-bold flex items-center space-x-1">
                      <DollarSign className="w-3 h-3" />
                      <span>{formatCurrency(trip.approx_budget)} Total</span>
                    </span>
                    {trip.travel_style && (
                      <span className="bg-slate-900 px-2.5 py-1 rounded-xl border border-slate-800 text-slate-400">
                        {trip.travel_style}
                      </span>
                    )}
                  </div>

                  {/* Included Destinations list */}
                  <div className="pt-1 space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                      Included Destinations ({destList.length})
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {destList.map((slug, i) => {
                        const d = allDestinations.find(x => x.slug === slug);
                        return (
                          <Link
                            key={i}
                            to={'/destination/' + slug}
                            className="bg-slate-950 hover:bg-amber-500/20 text-slate-300 hover:text-amber-300 border border-slate-800 text-[11px] px-2.5 py-0.5 rounded-lg transition-colors flex items-center space-x-1"
                          >
                            <MapPin className="w-2.5 h-2.5 text-amber-400" />
                            <span>{d ? d.name : slug}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Footer CTAs */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 font-mono">
                    Created: {new Date(trip.created_at || Date.now()).toLocaleDateString('en-IN')}
                  </span>

                  <Link
                    to={'/planner?interest=' + encodeURIComponent(trip.interest || 'Adventure') + '&days=' + trip.total_days + '&budget=' + trip.approx_budget}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-3.5 py-2 rounded-xl flex items-center space-x-1 transition-colors"
                  >
                    <span>View Itinerary</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Custom Trip Modal */}
      {createModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in max-h-[90vh] overflow-y-auto space-y-6">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white">Create Custom Karnataka Trip</h3>
                <p className="text-xs text-slate-400">Select from our 12 verified field study places to build your journey.</p>
              </div>
              <button
                onClick={() => setCreateModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateCustomTrip} className="space-y-4 text-xs">
              
              <div className="space-y-1.5">
                <label className="font-bold text-slate-300">Trip Title:</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-amber-400"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-300">Start Location:</label>
                  <select
                    value={newStartingLocation}
                    onChange={(e) => setNewStartingLocation(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Mysuru">Mysuru</option>
                    <option value="Hubballi">Hubballi</option>
                    <option value="Tumakuru">Tumakuru</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-300">Number of Days:</label>
                  <select
                    value={newDays}
                    onChange={(e) => setNewDays(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-amber-400"
                  >
                    {[1, 2, 3, 4, 5, 7].map(d => (
                      <option key={d} value={d}>{d} Days</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Destination Picker */}
              <div className="space-y-2 pt-2">
                <label className="font-bold text-slate-300 block">
                  Select Destinations ({selectedDestSlugs.length} selected):
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto p-1 border border-slate-800 rounded-2xl bg-slate-950/60">
                  {allDestinations.map((d) => {
                    const isSelected = selectedDestSlugs.includes(d.slug);
                    return (
                      <button
                        type="button"
                        key={d.slug}
                        onClick={() => toggleSelectDest(d.slug)}
                        className={`p-2.5 rounded-xl text-left border flex items-center justify-between transition-all ${
                          isSelected
                            ? 'bg-amber-500/20 border-amber-400 text-white'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <div className="pr-2">
                          <span className="font-bold text-xs block line-clamp-1">{d.name}</span>
                          <span className="text-[10px] text-slate-400">{d.district} • ₹{d.approx_budget_inr}</span>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-amber-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setCreateModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-500 text-slate-950 font-bold rounded-xl hover:bg-amber-400 shadow-md"
                >
                  Save Custom Trip
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
