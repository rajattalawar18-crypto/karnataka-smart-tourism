import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Sparkles, Calendar, DollarSign, MapPin, Compass, 
  RotateCcw, Bookmark, Share2, Printer, Check, 
  ArrowRight, ShieldCheck, Leaf, AlertCircle 
} from 'lucide-react';
import { api } from '../api/client';
import { formatCurrency } from '../utils/formatters';
import { saveTripLocal } from '../utils/storage';
import ItineraryTimeline from '../components/ItineraryTimeline';

export default function TripPlannerPage() {
  const [searchParams] = useSearchParams();

  // Form inputs
  const [startingLocation, setStartingLocation] = useState(searchParams.get('start') || 'Bengaluru');
  const [days, setDays] = useState(Number(searchParams.get('days')) || 3);
  const [budget, setBudget] = useState(Number(searchParams.get('budget')) || 5000);
  const [interest, setInterest] = useState(searchParams.get('interest') || 'Adventure');
  const [travelStyle, setTravelStyle] = useState('Standard');

  // Generation state
  const [loading, setLoading] = useState(false);
  const [planResult, setPlanResult] = useState(null);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(null);

  const interestOptions = [
    'Adventure', 'Nature', 'Heritage', 'Spiritual', 
    'Wellness', 'Beach & Coastal', 'Eco Tourism', 'Family'
  ];

  const travelStyles = [
    { id: 'Budget', label: 'Budget', desc: 'Homestays, public buses & local eateries' },
    { id: 'Standard', label: 'Standard', desc: 'Comfortable resorts, cab/car & popular dining' },
    { id: 'Comfort', label: 'Comfort', desc: 'Premium heritage stays, private AC vehicle & fine dining' }
  ];

  const startingCities = [
    'Bengaluru', 'Mysuru', 'Tumakuru', 'Hubballi', 
    'Mangaluru', 'Belagavi', 'Shivamogga', 'Hassan'
  ];

  const handleGeneratePlan = async (e) => {
    if (e) e.preventDefault();
    try {
      setLoading(true);
      setError(null);
      setSavedSuccess(false);

      const result = await api.generatePlan({
        starting_location: startingLocation,
        days: Number(days),
        budget: Number(budget),
        interest: interest,
        travel_style: travelStyle
      });

      setPlanResult(result);
    } catch (err) {
      console.error('Plan generation failed', err);
      setError('Could not generate plan. Please ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveTrip = async () => {
    if (!planResult) return;
    try {
      const tripPayload = {
        title: planResult.title,
        traveler_name: 'Karnataka Traveler',
        starting_location: planResult.starting_location,
        total_days: planResult.total_days,
        approx_budget: planResult.total_estimated_budget_inr,
        interest: planResult.interest,
        travel_style: planResult.travel_style,
        destinations_list: planResult.recommended_destinations.map(r => r.destination.slug),
        itinerary_data: planResult.itinerary
      };

      try {
        await api.saveTrip(tripPayload);
      } catch (apiErr) {
        console.warn('API save fallback to local storage', apiErr);
      }

      saveTripLocal(tripPayload);

      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (e) {
      console.error('Failed to save trip', e);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 px-3.5 py-1 rounded-full text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Smart Recommendation Engine</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-serif tracking-tight">
          Personalized Karnataka Trip Planner
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          Enter your trip parameters below. Our intelligent engine clusters verified Karnataka destinations into an optimized day-by-day morning, afternoon, and evening schedule.
        </p>
      </div>

      {/* Planner Form */}
      <div className="glass-card p-6 sm:p-10 rounded-3xl border border-slate-800 shadow-2xl max-w-4xl mx-auto">
        <form onSubmit={handleGeneratePlan} className="space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Starting Location */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>Starting Location</span>
              </label>
              <select
                value={startingLocation}
                onChange={(e) => setStartingLocation(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl py-3 px-3.5 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-400"
              >
                {startingCities.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Number of Days */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
                <span className="flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  <span>Number of Days</span>
                </span>
                <span className="text-amber-400 font-extrabold">{days} {days === 1 ? 'Day' : 'Days'}</span>
              </label>
              <div className="flex items-center space-x-2 pt-1">
                {[1, 2, 3, 4, 5, 7].map((num) => (
                  <button
                    type="button"
                    key={num}
                    onClick={() => setDays(num)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                      days === num
                        ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                        : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                    }`}
                  >
                    {num}d
                  </button>
                ))}
              </div>
            </div>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Approximate Budget */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
                <span className="flex items-center space-x-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-amber-400" />
                  <span>Approximate Budget (₹)</span>
                </span>
                <span className="text-amber-400 font-extrabold">{formatCurrency(budget)}</span>
              </label>
              <input
                type="range"
                min="1000"
                max="15000"
                step="500"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full accent-amber-500 bg-slate-800 h-2 rounded-lg cursor-pointer mt-2"
              />
              <div className="flex justify-between text-[10px] text-slate-500 pt-0.5">
                <span>₹1,000 (Day trip)</span>
                <span>₹5,000 (Weekend)</span>
                <span>₹15,000+ (Expedition)</span>
              </div>
            </div>

            {/* Travel Interest */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                <Compass className="w-3.5 h-3.5 text-amber-400" />
                <span>Primary Travel Interest</span>
              </label>
              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl py-3 px-3.5 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-400"
              >
                {interestOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

          </div>

          {/* Travel Style Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 block">
              Travel Style & Accommodation Preference
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {travelStyles.map((style) => (
                <button
                  type="button"
                  key={style.id}
                  onClick={() => setTravelStyle(style.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-1 ${
                    travelStyle === style.id
                      ? 'bg-amber-500/10 border-amber-400 text-white shadow-md'
                      : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:bg-slate-900'
                  }`}
                >
                  <span className={`text-xs font-bold ${travelStyle === style.id ? 'text-amber-400' : 'text-slate-200'}`}>
                    {style.label}
                  </span>
                  <span className="text-[11px] text-slate-400 leading-tight">
                    {style.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-amber-500 via-amber-600 to-red-600 hover:brightness-110 text-slate-950 font-extrabold text-sm sm:text-base py-4 rounded-2xl shadow-xl shadow-amber-500/20 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
            >
              <Sparkles className="w-5 h-5 fill-slate-950" />
              <span>{loading ? 'Generating Your Personalized Karnataka Plan...' : 'Generate Day-Wise Itinerary'}</span>
            </button>
          </div>

        </form>
      </div>

      {/* Generated Itinerary Section */}
      {planResult && (
        <div className="space-y-8 animate-in fade-in pt-4">
          
          {/* Plan Header Card */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-amber-500/40 bg-slate-900/90 shadow-2xl relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center space-x-2 text-xs font-bold text-amber-400">
                  <Sparkles className="w-4 h-4" />
                  <span>Personalized {planResult.interest} Odyssey</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif">
                  {planResult.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {planResult.summary}
                </p>

                {/* Sustainability Tip Pill */}
                {planResult.sustainability_tip && (
                  <div className="bg-emerald-500/10 border border-emerald-500/30 p-2.5 rounded-xl flex items-center space-x-2 text-xs text-emerald-300 mt-2">
                    <Leaf className="w-4 h-4 shrink-0 text-emerald-400" />
                    <span><strong>Green Travel:</strong> {planResult.sustainability_tip}</span>
                  </div>
                )}
              </div>

              {/* Action Buttons & Budget Stats */}
              <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4 shrink-0">
                
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-left lg:text-right w-full sm:w-auto">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Estimated Total Expense</span>
                  <span className="text-2xl font-extrabold text-amber-400">
                    {formatCurrency(planResult.total_estimated_budget_inr)}
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    Budget Allocated: {formatCurrency(planResult.allocated_budget_inr)}
                  </span>
                </div>

                <div className="flex items-center space-x-2 w-full sm:w-auto">
                  <button
                    onClick={handleSaveTrip}
                    className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
                      savedSuccess
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md shadow-amber-500/20'
                    }`}
                  >
                    {savedSuccess ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                    <span>{savedSuccess ? 'Trip Saved!' : 'Save Trip'}</span>
                  </button>

                  <button
                    onClick={handleGeneratePlan}
                    title="Regenerate Itinerary"
                    className="px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs border border-slate-700 transition-colors flex items-center space-x-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Regenerate</span>
                  </button>

                  <button
                    onClick={handleShare}
                    title="Share Trip Link"
                    className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs border border-slate-700 transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={handlePrint}
                    title="Print Itinerary"
                    className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs border border-slate-700 transition-colors"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>

            {/* Budget Breakdown Pill Badges */}
            {planResult.budget_breakdown && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800 text-xs">
                <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Transport & Fuel</span>
                  <span className="font-bold text-slate-200">{formatCurrency(planResult.budget_breakdown.transport)}</span>
                </div>
                <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Accommodation</span>
                  <span className="font-bold text-slate-200">{formatCurrency(planResult.budget_breakdown.accommodation)}</span>
                </div>
                <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Food & Dining</span>
                  <span className="font-bold text-slate-200">{formatCurrency(planResult.budget_breakdown.food_beverages)}</span>
                </div>
                <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                  <span className="text-slate-500 block text-[10px] uppercase font-bold">Entry & Activities</span>
                  <span className="font-bold text-slate-200">{formatCurrency(planResult.budget_breakdown.activities_entry)}</span>
                </div>
              </div>
            )}
          </div>

          {/* Day Wise Itinerary Timeline */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center space-x-2">
              <span>Day-Wise Schedule</span>
            </h3>
            <ItineraryTimeline itinerary={planResult.itinerary} />
          </div>

          {/* Recommended Destinations Highlights */}
          {planResult.recommended_destinations && (
            <div className="space-y-4 pt-6">
              <h3 className="text-xl font-bold text-white">Destinations in this Circuit</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {planResult.recommended_destinations.map((rec, i) => (
                  <div key={i} className="glass-card p-4 rounded-2xl border border-slate-800 flex items-start space-x-3">
                    <img
                      src={rec.destination.hero_image}
                      alt={rec.destination.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-amber-400 font-bold uppercase">{rec.destination.district}</span>
                        <span className="text-[10px] text-emerald-400 font-extrabold bg-emerald-500/10 px-1.5 py-0.5 rounded">
                          {rec.match_score}% Match
                        </span>
                      </div>
                      <Link to={'/destination/' + rec.destination.slug} className="font-bold text-xs text-white hover:text-amber-300 block line-clamp-1">
                        {rec.destination.name}
                      </Link>
                      <p className="text-[11px] text-slate-400 line-clamp-1">{rec.match_reasons?.[0]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
