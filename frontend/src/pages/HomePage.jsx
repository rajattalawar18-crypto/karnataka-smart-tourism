import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Compass, Sparkles, MapPin, Search, ArrowRight, 
  Calendar, Award, Heart, Shield, Leaf, CheckCircle2,
  TreePine, Flame, Landmark, Waves, Sun, Users, Mountain
} from 'lucide-react';
import { api } from '../api/client';
import DestinationCard from '../components/DestinationCard';
import AcademicBanner from '../components/AcademicBanner';

export default function HomePage() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadDestinations();
  }, []);

  const loadDestinations = async () => {
    try {
      setLoading(true);
      const data = await api.getDestinations({ sort_by: 'popular' });
      setDestinations(data);
    } catch (err) {
      console.error('Failed to load destinations', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate('/destinations?q=' + encodeURIComponent(searchQuery));
    } else {
      navigate('/destinations');
    }
  };

  const interestCards = [
    { name: 'Adventure', icon: Flame, color: 'from-amber-500 to-red-600', query: 'Adventure', desc: 'Rock climbing, river rafting & peak treks' },
    { name: 'Nature & Eco', icon: TreePine, color: 'from-emerald-500 to-teal-700', query: 'Nature', desc: 'Western Ghats, waterfalls & botanical sanctuaries' },
    { name: 'Heritage & History', icon: Landmark, color: 'from-rose-500 to-amber-700', query: 'Heritage', desc: 'Centuries-old stone temples & monolithic wonders' },
    { name: 'Spiritual & Sacred', icon: Sun, color: 'from-orange-400 to-amber-600', query: 'Spiritual', desc: 'Pilgrim maths, cave shrines & meditation retreats' },
    { name: 'Beach & Coastal', icon: Waves, color: 'from-cyan-500 to-blue-600', query: 'Beach', desc: 'Arabian sea crescent beaches & cliff trails' },
    { name: 'Family & Parks', icon: Users, color: 'from-purple-500 to-indigo-600', query: 'Family', desc: 'Lush urban gardens, museums & leisure spaces' },
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative pt-12 sm:pt-20 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10 space-y-6 sm:space-y-8">
          
          {/* Tag Pill */}
          <div className="inline-flex items-center space-x-2 bg-slate-900/80 border border-amber-500/40 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-xl backdrop-blur-md animate-in fade-in">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span className="text-amber-400">AICTE Innovation in Tourism Promotion</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300">12 Field-Verified Destinations</span>
          </div>

          {/* Main Title & Tagline */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight font-serif">
              Karnataka <span className="bg-gradient-to-r from-amber-400 via-red-500 to-amber-500 bg-clip-text text-transparent">Smart Tourism</span>
            </h1>
            <p className="text-lg sm:text-2xl text-slate-300 font-medium max-w-2xl mx-auto">
              "Discover Karnataka. Plan Smarter. Travel Better."
            </p>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Experience an intelligent tourism platform that matches your travel style, days, and budget to verified Karnataka destinations with day-wise itinerary optimization.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link
              to="/planner"
              className="bg-gradient-to-r from-amber-500 via-amber-600 to-red-600 text-slate-950 font-extrabold text-sm sm:text-base px-7 py-3.5 rounded-2xl shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-105 transition-all flex items-center space-x-2"
            >
              <Sparkles className="w-5 h-5 fill-slate-950" />
              <span>Plan My Trip</span>
            </Link>
            <Link
              to="/destinations"
              className="glass-card hover:bg-slate-800 text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-2xl border border-slate-700 hover:border-slate-500 transition-all flex items-center space-x-2"
            >
              <Compass className="w-5 h-5 text-amber-400" />
              <span>Explore Karnataka</span>
            </Link>
          </div>

          {/* Global Search Bar */}
          <div className="max-w-2xl mx-auto pt-6">
            <form onSubmit={handleSearch} className="relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by place, district (Tumakuru, Hassan, Uttara Kannada), or activity (Trekking, Rafting, Temple)..."
                className="w-full bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-2xl py-4 pl-12 pr-32 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-amber-400 shadow-2xl transition-all"
              />
              <button
                type="submit"
                className="absolute right-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl transition-colors shadow-sm"
              >
                Search
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* ==================== ACADEMIC BANNER ==================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AcademicBanner />
      </div>

      {/* ==================== SECTION: 12 FIELD STUDY DESTINATIONS ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
              <Award className="w-4 h-4" />
              <span>AICTE Student Field Study</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              12 Visited Project Destinations
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Researched and verified on-site by our student team during the Karnataka Tourism Promotion field study.
            </p>
          </div>
          <Link
            to="/destinations"
            className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center space-x-1 self-start sm:self-auto shrink-0 group"
          >
            <span>View All Destinations</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-80 bg-slate-900 rounded-2xl animate-pulse border border-slate-800"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {destinations.slice(0, 8).map((dest) => (
              <DestinationCard key={dest.id || dest.slug} destination={dest} />
            ))}
          </div>
        )}
      </section>

      {/* ==================== SECTION: EXPLORE BY INTEREST ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">Custom Tourism Circuits</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Explore Karnataka By Your Interest</h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Whether you crave heart-thumping rock adventures, tranquil centuries-old temples, or pristine Western Ghats rainforests.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {interestCards.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Link
                key={i}
                to={'/destinations?category=' + cat.query}
                className="glass-card glass-card-hover rounded-3xl p-6 border border-slate-800 relative overflow-hidden group flex flex-col justify-between space-y-4"
              >
                <div className="flex items-start justify-between">
                  <div className={'w-12 h-12 rounded-2xl bg-gradient-to-br ' + cat.color + ' flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform'}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-slate-400 group-hover:text-amber-400 flex items-center space-x-1">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">{cat.name}</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{cat.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ==================== SECTION: SMART TRIP PLANNER TEASER ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/40 border border-amber-500/30 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 px-3 py-1 rounded-lg text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Core Innovation</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-serif leading-tight">
                Personalized Karnataka Trip Planner
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Stop spending hours stitching disconnected blog recommendations. Enter your starting point, travel interest, days, and budget to generate a realistic, day-wise morning/afternoon/evening itinerary.
              </p>
              
              <ul className="space-y-2 text-xs text-slate-300 pt-2">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Calculates actual travel times & highway distances between destinations</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Itemized budget calculation formatted in Indian Rupees (₹)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Geographic regional clustering (Tumakuru, Hassan, Chikkaballapura, Coastal)</span>
                </li>
              </ul>

              <div className="pt-4">
                <Link
                  to="/planner"
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm px-6 py-3.5 rounded-2xl shadow-xl shadow-amber-500/20 inline-flex items-center space-x-2 transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Launch Smart Trip Planner ➔</span>
                </Link>
              </div>
            </div>

            {/* Teaser Preview Box */}
            <div className="glass-card p-6 rounded-2xl border border-slate-700/80 space-y-4 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                </div>
                <span className="text-slate-400 font-mono text-[10px]">Sample 3-Day Adventure Circuit</span>
              </div>

              <div className="space-y-3 font-sans">
                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80">
                  <span className="text-[10px] font-bold text-amber-400 uppercase">Day 1 • Tumakuru Peaks</span>
                  <p className="font-semibold text-white mt-0.5">Bengaluru ➔ Shivagange Betta ➔ Mandaragiri Hills</p>
                  <p className="text-slate-400 text-[11px] mt-1">Morning trek, cave exploration, Mydala lake sunset • ₹950 est.</p>
                </div>

                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80">
                  <span className="text-[10px] font-bold text-amber-400 uppercase">Day 2 • Chikkaballapura Sunrise</span>
                  <p className="font-semibold text-white mt-0.5">Nandi Hills ➔ Bhoga Nandishwara Temple</p>
                  <p className="text-slate-400 text-[11px] mt-1">Mist sunrise, Tipu Fort walls, 9th-century stepped tank • ₹1,100 est.</p>
                </div>

                <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80">
                  <span className="text-[10px] font-bold text-amber-400 uppercase">Day 3 • Silk & Vulture Sanctuary</span>
                  <p className="font-semibold text-white mt-0.5">Ramadevara Betta ➔ Pyramid Valley International</p>
                  <p className="text-slate-400 text-[11px] mt-1">Sholay rocks, vulture trail, cosmic pyramid meditation • ₹850 est.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==================== SECTION: RESPONSIBLE TOURISM & LOCAL ECONOMY ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Responsible Tourism */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-emerald-500/30 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Leaf className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">Travel Responsibly in Karnataka</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Preserve sacred hill trails, coastal ecosystems, and wildlife sanctuaries. Help us maintain zero-plastic policies at Nandi Hills, Dandeli, and Shivagange.
            </p>
            <ul className="space-y-2 text-xs text-slate-400 pt-1">
              <li>✓ Do not litter or leave plastics in sanctuary areas</li>
              <li>✓ Respect holy cave shrines and heritage stone inscriptions</li>
              <li>✓ Stay on marked trails and adhere to forest department rules</li>
            </ul>
            <div className="pt-2">
              <Link to="/responsible-tourism" className="text-xs font-bold text-emerald-400 hover:text-emerald-300 underline">
                Read Full Guidelines ➔
              </Link>
            </div>
          </div>

          {/* Support Local */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-amber-500/30 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">Support Local Karnataka Economy</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Empower rural communities by booking local homestays, hiring certified native guides, enjoying regional cuisine, and buying GI-tagged handicrafts like Channapatna toys and Mysore silk.
            </p>
            <ul className="space-y-2 text-xs text-slate-400 pt-1">
              <li>✓ Direct economic contribution to indigenous village guides</li>
              <li>✓ Authentic cultural & culinary immersion with local hosts</li>
              <li>✓ Preservation of traditional artisanal craft clusters</li>
            </ul>
            <div className="pt-2">
              <Link to="/responsible-tourism" className="text-xs font-bold text-amber-400 hover:text-amber-300 underline">
                Learn How to Support ➔
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ==================== SECTION: FIELD STUDY SHOWCASE ==================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-center">
        <div className="max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Student Research</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Our Karnataka Tourism Field Study</h2>
          <p className="text-xs sm:text-sm text-slate-400">
            A comprehensive academic exploration documenting tourism friction, digital interpretation gaps, and economic growth opportunities across Karnataka.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-left">
          {destinations.map((d) => (
            <Link
              key={d.slug}
              to={'/destination/' + d.slug}
              className="bg-slate-900/90 hover:bg-slate-800 p-3 rounded-2xl border border-slate-800 hover:border-amber-500/40 transition-all group"
            >
              <div className="w-full h-20 rounded-xl overflow-hidden mb-2 bg-slate-800">
                <img
                  src={d.hero_image}
                  alt={d.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=300&q=80';
                  }}
                />
              </div>
              <span className="text-[10px] text-amber-400 block font-semibold">{d.district}</span>
              <h4 className="font-bold text-xs text-white line-clamp-1 group-hover:text-amber-300">{d.name}</h4>
            </Link>
          ))}
        </div>

        <div className="pt-4">
          <Link
            to="/field-study"
            className="inline-flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold px-6 py-3 rounded-xl border border-slate-700 transition-colors"
          >
            <span>Explore Full Student Expedition Timeline ➔</span>
          </Link>
        </div>
      </section>

    </div>
  );
}
