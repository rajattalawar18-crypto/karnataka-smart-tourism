import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Heart, Shield, Leaf, MapPin, Sparkles } from 'lucide-react';

export default function Footer() {
  const quickDestinations = [
    { name: 'Shivagange Betta', slug: 'shivagange-betta' },
    { name: 'Lalbagh Garden', slug: 'lalbagh-botanical-garden' },
    { name: 'Cubbon Park', slug: 'cubbon-park' },
    { name: 'Nandi Hills', slug: 'nandi-hills' },
    { name: 'Bhoga Nandishwara', slug: 'bhoga-nandishwara-temple' },
    { name: 'Mandaragiri Hills', slug: 'mandaragiri-hills' },
    { name: 'Siddaganga Mutt', slug: 'siddaganga-mutt' },
    { name: 'Shravanabelagola', slug: 'shravanabelagola' },
    { name: 'Ramadevara Betta', slug: 'ramadevara-betta' },
    { name: 'Pyramid Valley', slug: 'pyramid-valley' },
    { name: 'Dandeli', slug: 'dandeli' },
    { name: 'Gokarna', slug: 'gokarna' },
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-sm mt-20">
      {/* Top Banner */}
      <div className="border-b border-slate-800/80 bg-slate-900/40 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex items-center space-x-3 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">Responsible & Eco Tourism</h4>
              <p className="text-xs text-slate-400">Preserve biodiversity, avoid single-use plastic, support locals.</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">Smart AI-Driven Planning</h4>
              <p className="text-xs text-slate-400">Multi-criteria routing according to days, interest, and budget.</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 justify-center md:justify-start">
            <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm">12 Field-Verified Sites</h4>
              <p className="text-xs text-slate-400">Direct on-ground research by our AICTE student project team.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-red-600 flex items-center justify-center text-slate-950 font-bold">
                <Compass className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">Karnataka Smart Tourism</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              An innovative digital platform designed to promote Karnataka tourism by helping travelers discover heritage, nature, spiritual, and adventure circuits with personalized algorithmic itineraries.
            </p>
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 text-xs">
              <span className="text-amber-400 font-semibold block mb-1">AICTE Academic Study:</span>
              <span className="text-slate-300">"Karnataka Tourism Promotion – Innovative Approach"</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Explore & Plan</h3>
            <ul className="space-y-2 text-xs">
              <li><Link to="/destinations" className="hover:text-amber-400 transition-colors">All Destinations</Link></li>
              <li><Link to="/planner" className="hover:text-amber-400 transition-colors">Smart Trip Planner</Link></li>
              <li><Link to="/recommendations" className="hover:text-amber-400 transition-colors">Recommendation Engine</Link></li>
              <li><Link to="/map" className="hover:text-amber-400 transition-colors">Interactive Tourism Map</Link></li>
              <li><Link to="/budget" className="hover:text-amber-400 transition-colors">Trip Cost Estimator</Link></li>
              <li><Link to="/my-trips" className="hover:text-amber-400 transition-colors">Saved Trips</Link></li>
            </ul>
          </div>

          {/* Field Study & Community */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Field Study & Insights</h3>
            <ul className="space-y-2 text-xs">
              <li><Link to="/field-study" className="hover:text-amber-400 transition-colors">Student Journey & Notes</Link></li>
              <li><Link to="/responsible-tourism" className="hover:text-amber-400 transition-colors">Responsible Travel Guide</Link></li>
              <li><Link to="/survey" className="hover:text-amber-400 transition-colors">Visitor Feedback Survey</Link></li>
              <li><Link to="/about" className="hover:text-amber-400 transition-colors">Academic Problem & Impact</Link></li>
              <li><Link to="/admin" className="hover:text-amber-400 transition-colors">Admin Dashboard</Link></li>
            </ul>
          </div>

          {/* 12 Visited Places */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-3">12 Field Study Places</h3>
            <div className="flex flex-wrap gap-1.5">
              {quickDestinations.map(d => (
                <Link
                  key={d.slug}
                  to={/destination/}
                  className="bg-slate-900 hover:bg-amber-500/20 hover:text-amber-300 hover:border-amber-500/40 border border-slate-800 text-[11px] px-2 py-1 rounded transition-colors"
                >
                  {d.name}
                </Link>
              ))}
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800/80 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© 2026 Karnataka Smart Tourism. AICTE Academic Project Demonstration.</p>
          <div className="flex items-center space-x-2 mt-2 sm:mt-0 text-slate-400">
            <span>Discover Karnataka. Plan Smarter. Travel Better.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
