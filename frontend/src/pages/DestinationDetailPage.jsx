import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  MapPin, Clock, DollarSign, Star, ShieldAlert, 
  Leaf, Navigation, Bus, Train, Plane, Car, 
  QrCode, Plus, Check, Heart, Share2, ArrowLeft, 
  Sparkles, CheckCircle2, Award, ExternalLink, Landmark, Compass
} from 'lucide-react';
import { api } from '../api/client';
import { formatCurrency, getCategoryBadgeColor } from '../utils/formatters';
import { getFavorites, toggleFavorite, saveTripLocal, getSavedTripsLocal } from '../utils/storage';
import QRModal from '../components/QRModal';
import MapView from '../components/MapView';

export default function DestinationDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [dest, setDest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qrOpen, setQrOpen] = useState(false);
  const [isFav, setIsFav] = useState(false);
  const [copied, setCopied] = useState(false);
  const [addedToTrip, setAddedToTrip] = useState(false);
  const [activeImage, setActiveImage] = useState('');

  useEffect(() => {
    fetchDestination();
  }, [slug]);

  const fetchDestination = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getDestination(slug);
      setDest(data);
      setActiveImage(data.hero_image);
      setIsFav(getFavorites().includes(data.slug));
    } catch (err) {
      setError('Destination not found');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFav = () => {
    if (!dest) return;
    const updated = toggleFavorite(dest.slug);
    setIsFav(updated.includes(dest.slug));
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddToTrip = () => {
    if (!dest) return;
    const existing = getSavedTripsLocal();
    const defaultTrip = existing[0] || {
      title: 'My Custom Karnataka Trip',
      traveler_name: 'Karnataka Traveler',
      starting_location: 'Bengaluru',
      total_days: 2,
      approx_budget: 3000,
      interest: dest.categories.split(',')[0].trim(),
      travel_style: 'Standard',
      destinations_list: [],
      itinerary_data: []
    };

    if (!defaultTrip.destinations_list.includes(dest.slug)) {
      defaultTrip.destinations_list.push(dest.slug);
      saveTripLocal(defaultTrip);
    }
    setAddedToTrip(true);
    setTimeout(() => setAddedToTrip(false), 2500);
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-amber-500 border-t-transparent animate-spin mx-auto"></div>
        <p className="text-sm text-slate-400">Loading Karnataka destination details...</p>
      </div>
    );
  }

  if (error || !dest) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Destination Not Found</h2>
        <p className="text-xs text-slate-400">The destination you are looking for does not exist in our database.</p>
        <Link to="/destinations" className="bg-amber-500 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl inline-block">
          Back to Directory
        </Link>
      </div>
    );
  }

  const categories = (dest.categories || '').split(',').map(c => c.trim()).filter(Boolean);
  const gallery = [dest.hero_image, ...(dest.gallery_images || [])].filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Back Navigation Bar */}
      <div className="flex items-center justify-between">
        <Link
          to="/destinations"
          className="inline-flex items-center space-x-1.5 text-xs text-slate-400 hover:text-amber-400 transition-colors font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Destinations</span>
        </Link>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleShare}
            className="bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs px-3 py-1.5 rounded-xl border border-slate-700 flex items-center space-x-1.5 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copied ? 'Link Copied!' : 'Share'}</span>
          </button>
          <button
            onClick={handleToggleFav}
            className={`px-3 py-1.5 rounded-xl text-xs flex items-center space-x-1.5 border transition-colors ${
              isFav
                ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-400 text-rose-400' : ''}`} />
            <span>{isFav ? 'Saved' : 'Favorite'}</span>
          </button>
        </div>
      </div>

      {/* Hero Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative h-72 sm:h-96 w-full rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl">
            <img
              src={activeImage}
              alt={dest.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
            
            {/* Overlay district badge */}
            <div className="absolute bottom-4 left-4 flex items-center space-x-2 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700 text-xs font-semibold text-slate-200">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{dest.district}, Karnataka</span>
            </div>
          </div>

          {/* Gallery Thumbnails */}
          {gallery.length > 1 && (
            <div className="flex items-center space-x-3 overflow-x-auto pb-2">
              {gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`relative w-20 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                    activeImage === img ? 'border-amber-400 scale-105 shadow-md' : 'border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Key Details & Quick Actions */}
        <div className="lg:col-span-5 space-y-5">
          
          <div>
            {/* Category Badges */}
            <div className="flex flex-wrap gap-1.5 mb-2.5">
              {categories.map((c, i) => (
                <span key={i} className={`text-xs px-2.5 py-1 rounded-lg border font-semibold ${getCategoryBadgeColor(c)}`}>
                  {c}
                </span>
              ))}
              {dest.is_field_study && (
                <span className="bg-amber-500 text-slate-950 text-xs px-2.5 py-1 rounded-lg font-bold flex items-center space-x-1">
                  <Award className="w-3 h-3" />
                  <span>Field Study Site</span>
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
              {dest.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              {dest.short_description}
            </p>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="glass-card p-3.5 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Approx. Budget</span>
              <span className="text-base font-extrabold text-amber-400">
                {formatCurrency(dest.approx_budget_inr)}
                <span className="text-[10px] text-slate-400 font-normal"> / person</span>
              </span>
            </div>

            <div className="glass-card p-3.5 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">From Bengaluru</span>
              <span className="text-base font-extrabold text-white">
                {dest.distance_from_bengaluru_km} km
              </span>
            </div>

            <div className="glass-card p-3.5 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Best Time</span>
              <span className="text-xs font-semibold text-slate-200 line-clamp-1">
                {dest.best_time_to_visit}
              </span>
            </div>

            <div className="glass-card p-3.5 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Suggested Duration</span>
              <span className="text-xs font-semibold text-slate-200 line-clamp-1">
                {dest.suggested_duration}
              </span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-2.5 pt-2">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={handleAddToTrip}
                className={`py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                  addedToTrip
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20'
                }`}
              >
                {addedToTrip ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{addedToTrip ? 'Added to My Trips' : 'Add to Trip'}</span>
              </button>

              <button
                onClick={() => setQrOpen(true)}
                className="bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center space-x-2 transition-colors"
              >
                <QrCode className="w-4 h-4 text-amber-400" />
                <span>Generate QR Guide</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to={'/planner?dest=' + dest.slug + '&interest=' + encodeURIComponent(categories[0] || 'General')}
                className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl border border-slate-700 flex items-center justify-center space-x-1.5 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Plan Itinerary</span>
              </Link>

              <a
                href={dest.google_maps_url}
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl border border-slate-700 flex items-center justify-center space-x-1.5 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-red-400" />
                <span>View on Map</span>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Detailed Content Tabs & Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
        
        {/* Main Information: Left 8 Columns */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* About Section */}
          <section className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-3">
            <h2 className="text-xl font-bold text-white flex items-center space-x-2">
              <span>About {dest.name}</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {dest.detailed_description}
            </p>
          </section>

          {/* Why Visit Section */}
          <section className="glass-card p-6 sm:p-8 rounded-3xl border border-amber-500/20 bg-amber-500/5 space-y-3">
            <h2 className="text-xl font-bold text-amber-400 flex items-center space-x-2">
              <Sparkles className="w-5 h-5" />
              <span>Why Visit</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
              {dest.why_visit}
            </p>
          </section>

          {/* Major Attractions & Things to Do */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Major Attractions */}
            <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center space-x-2">
                <Landmark className="w-4 h-4 text-amber-400" />
                <span>Major Attractions</span>
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-300">
                {(dest.major_attractions || []).map((item, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Things to Do */}
            <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center space-x-2">
                <Compass className="w-4 h-4 text-emerald-400" />
                <span>Things to Do</span>
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-300">
                {(dest.things_to_do || []).map((item, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* How to Reach / Travel Options */}
          <section className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center space-x-2">
              <Navigation className="w-5 h-5 text-amber-400" />
              <span>How to Reach {dest.name}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {dest.travel_options?.by_road && (
                <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-1.5">
                  <div className="flex items-center space-x-2 text-amber-400 font-bold">
                    <Car className="w-4 h-4" />
                    <span>By Road</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{dest.travel_options.by_road}</p>
                </div>
              )}

              {dest.travel_options?.by_bus && (
                <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-1.5">
                  <div className="flex items-center space-x-2 text-amber-400 font-bold">
                    <Bus className="w-4 h-4" />
                    <span>By Bus</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{dest.travel_options.by_bus}</p>
                </div>
              )}

              {dest.travel_options?.by_train && (
                <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-1.5">
                  <div className="flex items-center space-x-2 text-amber-400 font-bold">
                    <Train className="w-4 h-4" />
                    <span>By Train</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{dest.travel_options.by_train}</p>
                </div>
              )}

              {dest.travel_options?.nearest_airport && (
                <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-1.5">
                  <div className="flex items-center space-x-2 text-amber-400 font-bold">
                    <Plane className="w-4 h-4" />
                    <span>Nearest Airport</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{dest.travel_options.nearest_airport}</p>
                </div>
              )}
            </div>
          </section>

          {/* Interactive Map Preview */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">Location & Geometry</h2>
            <MapView
              destinations={[dest]}
              selectedSlug={dest.slug}
              center={[dest.latitude, dest.longitude]}
              zoom={11}
              height="380px"
            />
          </section>

        </div>

        {/* Sidebar: Right 4 Columns */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Safety Tips Card */}
          <div className="glass-card p-6 rounded-3xl border border-amber-500/30 space-y-3">
            <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
              <ShieldAlert className="w-4 h-4" />
              <span>Safety & Visitor Tips</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              {(dest.safety_tips || []).map((tip, i) => (
                <li key={i} className="flex items-start space-x-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Responsible Tourism Card */}
          <div className="glass-card p-6 rounded-3xl border border-emerald-500/30 bg-emerald-500/5 space-y-3">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
              <Leaf className="w-4 h-4" />
              <span>Responsible Tourism Tips</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              {(dest.responsible_tourism_tips || []).map((tip, i) => (
                <li key={i} className="flex items-start space-x-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Nearby Attractions */}
          {dest.nearby_attractions && dest.nearby_attractions.length > 0 && (
            <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-white">Nearby Attractions</h3>
              <ul className="space-y-2 text-xs text-slate-300">
                {dest.nearby_attractions.map((near, i) => (
                  <li key={i} className="flex items-center space-x-2 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{near}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Student Field Study Research Box */}
          {dest.is_field_study && (
            <div className="glass-card p-6 rounded-3xl border border-slate-700 bg-slate-900/80 space-y-2 text-xs">
              <div className="flex items-center space-x-2 text-amber-400 font-bold">
                <Award className="w-4 h-4" />
                <span>Field Study Researcher Notes</span>
              </div>
              <p className="text-slate-300 leading-relaxed italic">
                "{dest.field_study_notes || 'Observed visitor flow, trail conditions, and local economic impact as part of the AICTE Karnataka Tourism Promotion study.'}"
              </p>
              <div className="pt-2">
                <Link to="/field-study" className="text-amber-400 hover:text-amber-300 font-semibold underline">
                  View Full 12-Location Journey ➔
                </Link>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* QR Guide Modal */}
      {qrOpen && (
        <QRModal
          destination={dest}
          onClose={() => setQrOpen(false)}
        />
      )}

    </div>
  );
}
