import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Compass, MapPin, Calendar, Heart, Award, 
  Leaf, MessageSquare, ShieldCheck, Menu, X, 
  Sparkles, Navigation
} from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Smart Planner', path: '/planner', highlight: true },
    { name: 'Recommendations', path: '/recommendations' },
    { name: 'Cost Estimator', path: '/budget' },
    { name: 'Interactive Map', path: '/map' },
    { name: 'My Trips', path: '/my-trips' },
    { name: 'Field Study', path: '/field-study' },
    { name: 'Responsible Travel', path: '/responsible-tourism' },
    { name: 'Survey', path: '/survey' },
    { name: 'About Project', path: '/about' },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80">
      {/* AICTE Academic Project Top Banner */}
      <div className="bg-gradient-to-r from-amber-600 via-red-600 to-amber-700 text-slate-950 py-1 px-4 text-xs font-semibold">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="bg-slate-950 text-amber-400 px-2 py-0.5 rounded text-[10px] tracking-wider uppercase font-bold">AICTE Project</span>
            <span className="text-slate-100 hidden sm:inline">Karnataka Tourism Promotion – Innovative Digital Platform</span>
          </div>
          <Link to="/about" className="text-slate-100 hover:text-amber-200 underline text-[11px] font-medium">
            Learn More ➔
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-red-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <Compass className="w-6 h-6 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-lg text-slate-100 tracking-tight">Karnataka</span>
                <span className="font-extrabold text-lg bg-gradient-to-r from-amber-400 to-amber-500 bg-clip-text text-transparent">Smart Tourism</span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium tracking-wide -mt-0.5">Plan Smarter. Travel Better.</p>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.slice(0, 7).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  link.highlight
                    ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold hover:brightness-110 shadow-sm shadow-amber-500/20'
                    : isActive(link.path)
                    ? 'bg-slate-800 text-amber-400 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* More Dropdown */}
            <div className="relative group pl-1">
              <button className="px-2.5 py-1.5 text-xs text-slate-300 hover:text-white rounded-lg hover:bg-slate-800/60 font-medium flex items-center space-x-1">
                <span>More</span>
                <span className="text-[9px]">▼</span>
              </button>
              <div className="absolute right-0 top-full mt-1 w-48 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-2 hidden group-hover:block transition-all animate-in fade-in">
                {navLinks.slice(7).map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block px-4 py-2 text-xs transition-colors ${
                      isActive(link.path) ? 'text-amber-400 bg-slate-800/80 font-medium' : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="border-t border-slate-800 my-1"></div>
                <Link
                  to="/admin"
                  className="block px-4 py-2 text-xs text-amber-400 hover:bg-slate-800/50 font-medium flex items-center space-x-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin Panel</span>
                </Link>
              </div>
            </div>
          </nav>

          {/* Quick CTA */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              to="/planner"
              className="flex items-center space-x-1.5 bg-gradient-to-r from-red-600 to-amber-600 text-white text-xs font-bold px-3.5 py-2 rounded-lg hover:shadow-lg hover:shadow-red-500/20 hover:scale-[1.02] transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Plan My Trip</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <Link
              to="/planner"
              className="bg-amber-500 text-slate-950 font-bold text-xs px-2.5 py-1.5 rounded-lg flex items-center space-x-1"
            >
              <Sparkles className="w-3 h-3" />
              <span>Plan</span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                isActive(link.path)
                  ? 'bg-amber-500/10 text-amber-400 font-semibold border-l-2 border-amber-400'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-800">
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-amber-400 flex items-center space-x-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Admin Dashboard</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
