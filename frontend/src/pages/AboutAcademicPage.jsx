import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, Target, Lightbulb, TrendingUp, Compass, 
  Sparkles, CheckCircle2, Shield, Code, Server, Database, Globe 
} from 'lucide-react';

export default function AboutAcademicPage() {
  const impactItems = [
    { title: 'Promotes Lesser-Known Destinations', desc: 'Directs traveler traffic to hidden archaeological gems and eco-trails beyond overcrowded tourist hotspots.' },
    { title: 'Improves Tourist Experience', desc: 'Eliminates travel friction with algorithmic morning/afternoon/evening schedules, travel time metrics, and authentic cuisine recommendations.' },
    { title: 'Encourages Longer & Better Trips', desc: 'Intelligently connects complementary regional clusters (e.g. Tumakuru peaks, Chikkaballapura heritage, Uttara Kannada nature) for multi-day itineraries.' },
    { title: 'Empowers Local Grassroots Economy', desc: 'Channels tourism revenue directly to certified local guides, village homestays, rural farmers, and GI-tagged handicraft artisans.' },
    { title: 'Embeds Responsible Tourism', desc: 'Promotes plastic-free eco zones, wildlife sanctuary safety regulations, and respectful pilgrimage guidelines.' },
    { title: 'Digitally Accessible for All', desc: 'Zero paid API reliance; supports touchless on-site smartphone QR code scanning and offline browser caching.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 px-3.5 py-1 rounded-full text-xs font-bold">
          <Award className="w-3.5 h-3.5" />
          <span>AICTE Academic Demonstration Document</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
          Karnataka Tourism Promotion
        </h1>
        <p className="text-sm sm:text-base text-amber-400 font-semibold">
          "Innovative Approach via Personalized Digital Travel Engineering"
        </p>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          Academic project presenting a modern technological solution to enhance discovery, algorithmic itinerary generation, and sustainable tourism across Karnataka.
        </p>
      </div>

      {/* Problem, Solution, Impact 3-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* The Problem */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-red-500/30 bg-red-950/10 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-red-500/20 text-red-400 flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">1. The Problem</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Tourists encounter steep friction discovering lesser-known historical, spiritual, and adventure sites across Karnataka. Travel planning currently relies on scattered blogs with inaccurate travel times, lack of transparent Indian Rupee budgeting, and zero contextual guidance on local heritage and environmental rules.
          </p>
        </div>

        {/* The Solution */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-amber-500/30 bg-amber-950/10 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <Lightbulb className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">2. Our Innovation</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            <strong>Karnataka Smart Tourism</strong> provides an integrated full-stack platform featuring the <em>Personalized Karnataka Tourism Planner</em>, a deterministic multi-criteria recommendation engine, 12 verified field study destination records, on-site QR mobile guides, and an interactive budget calculator.
          </p>
        </div>

        {/* The Impact */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-emerald-500/30 bg-emerald-950/10 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-white">3. Measurable Impact</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Bridges the digital accessibility divide for Karnataka tourism, promotes eco-friendly zero-plastic behaviors, balances weekend crowd distribution away from congested peaks, and channels economic spending directly to native homestays and guides.
          </p>
        </div>

      </div>

      {/* Tangible AICTE Outcomes Grid */}
      <section className="glass-card p-6 sm:p-10 rounded-3xl border border-slate-800 space-y-6">
        <div className="border-b border-slate-800 pb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Key Educational & Societal Contributions
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            How our research and technological implementation support Karnataka state tourism promotion goals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {impactItems.map((item, i) => (
            <div key={i} className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{item.title}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technology & Architecture */}
      <section className="bg-slate-900/80 p-6 sm:p-10 rounded-3xl border border-slate-800 space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-white">
          Technology Stack & System Architecture
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-amber-400 font-bold">
              <Code className="w-4 h-4" />
              <span>Frontend Architecture</span>
            </div>
            <p className="text-slate-300">React 18, Vite, Tailwind CSS, Lucide Icons, React Router, Recharts analytics.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-emerald-400 font-bold">
              <Server className="w-4 h-4" />
              <span>Backend & API Layer</span>
            </div>
            <p className="text-slate-300">Python Flask, REST API endpoints, CORS middleware, Smart Clustering algorithms.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-cyan-400 font-bold">
              <Database className="w-4 h-4" />
              <span>Data Persistence</span>
            </div>
            <p className="text-slate-300">SQLite (tourism.db), relational schema, JSON attribute embedding, LocalStorage sync.</p>
          </div>

          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-rose-400 font-bold">
              <Globe className="w-4 h-4" />
              <span>Zero Paid API Footprint</span>
            </div>
            <p className="text-slate-300">OpenStreetMap via Leaflet, client-side SVG QR code generator, deterministic scoring.</p>
          </div>
        </div>
      </section>

      {/* 12 Visited Destinations Showcase */}
      <section className="space-y-4 text-center max-w-4xl mx-auto">
        <h2 className="text-xl font-bold text-white">12 On-Ground Researched Karnataka Destinations</h2>
        <div className="flex flex-wrap justify-center gap-2 text-xs">
          {[
            'Shivagange Betta', 'Lalbagh Botanical Garden', 'Cubbon Park', 'Nandi Hills',
            'Bhoga Nandishwara Temple', 'Mandaragiri Hills', 'Siddaganga Mutt', 'Shravanabelagola',
            'Ramadevara Betta', 'Pyramid Valley', 'Dandeli', 'Gokarna'
          ].map((place, i) => (
            <span key={i} className="bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 text-slate-300 font-medium">
              📍 {place}
            </span>
          ))}
        </div>
        <div className="pt-4">
          <Link
            to="/field-study"
            className="bg-amber-500 text-slate-950 font-bold text-xs px-6 py-3 rounded-xl hover:bg-amber-400 transition-colors shadow-md inline-block"
          >
            Explore Student Field Study Journey ➔
          </Link>
        </div>
      </section>

    </div>
  );
}
