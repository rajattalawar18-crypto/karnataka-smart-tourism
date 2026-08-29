import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Leaf, Heart, ShieldAlert, Award, CheckCircle2, 
  Trash2, Compass, Sparkles, Building, Coffee, ShoppingBag 
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ResponsibleTourismPage() {
  const [pledged, setPledged] = useState(false);
  const [pledgeName, setPledgeName] = useState('');

  const handlePledge = (e) => {
    e.preventDefault();
    if (!pledgeName.trim()) return;
    setPledged(true);
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (e) {}
  };

  const sensitiveDestinations = [
    {
      name: 'Dandeli Wildlife & Kali River',
      rules: 'Zero-plastic zone along riverbanks. Strictly no loud music in jungle camps to protect Great Hornbills and big cats. Follow certified river guide instructions during rafting.'
    },
    {
      name: 'Gokarna Sacred Coast & Cliffs',
      rules: 'Keep beaches pristine: dispose of glass and plastics in municipal bins. Dress respectfully when visiting the 4th-century Mahabaleshwara Atmalinga precinct.'
    },
    {
      name: 'Shivagange Betta & Cave Temples',
      rules: 'Preserve holy water springs (Olakal Theertha). Do not feed or tease monkeys with plastic packets. Maintain silence in rock-cut sanctums.'
    },
    {
      name: 'Nandi Hills Mist Fortress',
      rules: 'Adhere to online parking guidelines. Strictly no littering in horticulture gardens. Stay behind safety railings at Tipu Drop cliff.'
    },
    {
      name: 'Ramadevara Betta Vulture Sanctuary',
      rules: 'Critical bird habitat: drones and loud music are strictly banned. Do not deviate from marked 400-step stone trail into dense scrub.'
    },
    {
      name: 'Mandaragiri Hills & Mydala Lake',
      rules: 'Do not deface 12th-century Jain basadis or rocks. Avoid swimming in deep lake trenches. Keep the Pinchi Peacock dome spotless.'
    }
  ];

  const localEconomyPillars = [
    {
      title: 'Certified Local Guides',
      desc: 'Hiring certified youth and native village guides provides direct sustainable livelihoods and enriches your trip with authentic folklore.',
      icon: Compass
    },
    {
      title: 'Homestays & Family Inns',
      desc: 'Opting for registered Karnataka homestays channels 90% of hospitality spending directly to local host families rather than distant conglomerates.',
      icon: Building
    },
    {
      title: 'GI-Tagged Handicrafts',
      desc: 'Purchase genuine GI crafts: Channapatna wooden lacquerware toys, Mysore silk sarees, Ilkal weaves, and Bidriware metalwork directly from artisans.',
      icon: ShoppingBag
    },
    {
      title: 'Regional Gastronomy & Agri-Produce',
      desc: 'Enjoy authentic Khanavali meals, Ragi Mudde, Malnad Akki Roti, Neer Dosa, organic Coorg honey, and Tumakuru tender coconuts from small stalls.',
      icon: Coffee
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-emerald-500/20 text-emerald-300 px-3.5 py-1 rounded-full text-xs font-bold">
          <Leaf className="w-3.5 h-3.5" />
          <span>Sustainable Travel Charter</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
          Travel Responsibly in Karnataka
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Sustainable tourism is central to the AICTE Karnataka Tourism Promotion framework. Learn how every visitor can protect fragile ecosystems and directly empower local communities.
        </p>
      </div>

      {/* 8 Core Responsible Travel Directives */}
      <section className="glass-card p-6 sm:p-10 rounded-3xl border border-slate-800 space-y-6">
        <div className="border-b border-slate-800 pb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center space-x-2">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            <span>The 8 Golden Directives for Karnataka Travelers</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Simple mindful habits that leave a positive, lasting imprint on destinations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'Say No to Single-Use Plastic', desc: 'Carry refillable metal bottles. Avoid discarding wrappers or plastic cups on hill trails and riverbeds.' },
            { title: 'Respect Heritage & Temples', desc: 'Dress modestly, remove footwear where indicated, and never carve names on centuries-old granite boulders.' },
            { title: 'Protect Sensitive Wildlife', desc: 'Follow forest department check-post rules. Do not fly drones or blast loudspeakers in sanctuaries like Ramanagara & Dandeli.' },
            { title: 'Support Local Businesses', desc: 'Buy from roadside farmers, eat at local mess counters, and hire licensed local guides.' },
            { title: 'Stay on Demarcated Trails', desc: 'Avoid wandering into protected scrub forest to prevent soil erosion and unintended wildlife encounters.' },
            { title: 'Water & Lake Safety', desc: 'Do not enter deep lakes (e.g. Mydala) or sea currents without certified life guards and equipment.' },
            { title: 'Honor Local Culture', desc: 'Ask permission before taking portraits of village elders and respect traditional customs at mutts and maths.' },
            { title: 'Leave No Trace', desc: 'Take back everything you bring. Leave scenic viewpoints cleaner than you found them.' }
          ].map((item, i) => (
            <div key={i} className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center space-x-2 text-emerald-400 font-bold text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{item.title}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sensitive Location Specific Guidelines */}
      <section className="space-y-6">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Location-Specific Protocols
          </h2>
          <span className="text-xs text-amber-400 font-semibold">Field Study Directives</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sensitiveDestinations.map((s, i) => (
            <div key={i} className="glass-card p-6 rounded-3xl border border-slate-800 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider bg-amber-500/10 px-2 py-0.5 rounded">
                  Conservation Note
                </span>
                <h3 className="text-base font-bold text-white">{s.name}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{s.rules}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Support Local Economy Framework */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 border border-amber-500/30 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Heart className="w-4 h-4" />
            <span>AICTE Economic Innovation Goal</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-serif">
            Support Local Karnataka: The 4 Pillars
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            How sustainable tourism directly fuels grassroots rural employment and artisanal heritage in Karnataka.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {localEconomyPillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <div key={i} className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-white">{p.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Responsible Traveler Pledge Form */}
      <section className="glass-card p-6 sm:p-10 rounded-3xl border border-emerald-500/30 max-w-2xl mx-auto text-center space-y-5">
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
          <Award className="w-6 h-6" />
        </div>
        
        <div className="space-y-1.5">
          <h3 className="text-xl sm:text-2xl font-bold text-white">Take the Karnataka Responsible Traveler Pledge</h3>
          <p className="text-xs text-slate-300 max-w-md mx-auto">
            Join thousands of conscious travelers committing to zero-waste, ethical cultural appreciation, and local economic support.
          </p>
        </div>

        {pledged ? (
          <div className="bg-emerald-500/20 border border-emerald-500/40 p-5 rounded-2xl space-y-2 text-emerald-300 animate-in zoom-in-95">
            <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-400" />
            <h4 className="font-bold text-sm text-white">Thank You, {pledgeName}!</h4>
            <p className="text-xs text-slate-300">
              You have taken the official pledge for sustainable Karnataka exploration. Your commitment helps preserve our heritage for future generations.
            </p>
          </div>
        ) : (
          <form onSubmit={handlePledge} className="flex flex-col sm:row gap-2 max-w-md mx-auto">
            <input
              type="text"
              value={pledgeName}
              onChange={(e) => setPledgeName(e.target.value)}
              placeholder="Enter your name / college / team..."
              className="flex-1 bg-slate-950 border border-slate-700 rounded-xl py-2.5 px-3.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400"
              required
            />
            <button
              type="submit"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl transition-colors shadow-md"
            >
              Sign Pledge ✍️
            </button>
          </form>
        )}
      </section>

    </div>
  );
}
