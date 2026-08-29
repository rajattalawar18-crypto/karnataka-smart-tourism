import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, MapPin, Calendar, CheckCircle2, 
  ArrowRight, Compass, Sparkles, BookOpen, QrCode, Leaf 
} from 'lucide-react';
import { api } from '../api/client';
import { formatCurrency } from '../utils/formatters';

export default function FieldStudyPage() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFieldStudyData();
  }, []);

  const fetchFieldStudyData = async () => {
    try {
      setLoading(true);
      const data = await api.getDestinations();
      setDestinations(data);
    } catch (err) {
      console.error('Failed to load field study destinations', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 px-3.5 py-1 rounded-full text-xs font-bold">
          <Award className="w-3.5 h-3.5" />
          <span>AICTE Student Project Field Expedition</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
          Our Karnataka Tourism Field Study
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Our team visited multiple destinations across Karnataka as part of an academic activity on <strong>"Karnataka Tourism Promotion – Innovative Approach."</strong> Here is our documented journey, field notes, and digital interpretation findings.
        </p>
      </div>

      {/* Research Methodology Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-2.5">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
            1
          </div>
          <h3 className="text-base font-bold text-white">On-Ground Site Audits</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Audited accessibility, trekking difficulty, visitor signage, plastic waste control, and public transport connectivity across 12 unique locations.
          </p>
        </div>

        <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-2.5">
          <div className="w-10 h-10 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center font-bold">
            2
          </div>
          <h3 className="text-base font-bold text-white">Tourist Friction Surveys</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Interviewed domestic travelers, solo backpackers, and families to identify key barriers in discovering lesser-known historical & nature sites.
          </p>
        </div>

        <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-2.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            3
          </div>
          <h3 className="text-base font-bold text-white">Digital Guide & QR Prototyping</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Formulated the digital recommendation engine and touchless on-site QR guide system to connect tourists with verified local insights.
          </p>
        </div>
      </div>

      {/* 12 Locations Expedition Timeline */}
      <div className="space-y-8">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h2 className="text-2xl font-bold text-white">
            The 12 Visited Field Study Locations
          </h2>
          <span className="text-xs text-amber-400 font-semibold">100% On-Ground Verified</span>
        </div>

        {loading ? (
          <div className="space-y-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-44 bg-slate-900 rounded-3xl animate-pulse border border-slate-800"></div>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {destinations.map((dest, idx) => (
              <div
                key={dest.id || dest.slug}
                className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition-all grid grid-cols-1 lg:grid-cols-12 gap-6 items-center group"
              >
                {/* Number & Image: 4 Cols */}
                <div className="lg:col-span-4 relative rounded-2xl overflow-hidden h-48 bg-slate-900 border border-slate-800">
                  <img
                    src={dest.hero_image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80';
                    }}
                  />
                  <div className="absolute top-3 left-3 bg-amber-500 text-slate-950 text-xs font-black px-2.5 py-1 rounded-lg shadow-md">
                    Stop #{idx + 1}
                  </div>
                  <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[11px] font-medium text-slate-200">
                    {dest.district}
                  </div>
                </div>

                {/* Information: 8 Cols */}
                <div className="lg:col-span-8 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] text-amber-400 font-bold uppercase tracking-wider">
                      {dest.categories}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">
                      {dest.distance_from_bengaluru_km} km from BLR • Approx {formatCurrency(dest.approx_budget_inr)}
                    </span>
                  </div>

                  <Link to={'/destination/' + dest.slug}>
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                      {dest.name}
                    </h3>
                  </Link>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {dest.short_description}
                  </p>

                  {/* Student Field Note Quote Box */}
                  <div className="bg-slate-950/90 p-3.5 rounded-2xl border border-slate-800 text-xs text-slate-300 space-y-1">
                    <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
                      Field Study Observation:
                    </span>
                    <p className="italic text-slate-400">
                      "{dest.field_study_notes || 'Assessed trail conditions, visitor infrastructure, and digital signage opportunities for this site.'}"
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center space-x-2 text-[11px] text-emerald-400">
                      <Leaf className="w-3.5 h-3.5" />
                      <span>{dest.responsible_tourism_tips?.[0] || 'Eco-tourism guidelines observed'}</span>
                    </div>

                    <Link
                      to={'/destination/' + dest.slug}
                      className="bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all border border-slate-700 flex items-center space-x-1"
                    >
                      <span>Full Case Record</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
