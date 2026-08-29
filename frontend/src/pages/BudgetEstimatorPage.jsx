import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  DollarSign, Calculator, Users, Calendar, 
  Car, Utensils, BedDouble, Ticket, ShoppingBag, 
  RotateCcw, Sparkles, CheckCircle2 
} from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export default function BudgetEstimatorPage() {
  const [travelers, setTravelers] = useState(2);
  const [days, setDays] = useState(2);

  // Category daily/trip cost estimates per person
  const [transportCost, setTransportCost] = useState(1200);
  const [foodCostDaily, setFoodCostDaily] = useState(500);
  const [stayCostDaily, setStayCostDaily] = useState(1200);
  const [activitiesCost, setActivitiesCost] = useState(600);
  const [miscCost, setMiscCost] = useState(400);

  // Calculated totals
  const totalTransport = transportCost;
  const totalStay = (days > 1 ? (days - 1) : 0) * stayCostDaily * Math.ceil(travelers / 2);
  const totalFood = foodCostDaily * days * travelers;
  const totalActivities = activitiesCost * travelers;
  const totalMisc = miscCost * travelers;

  const grandTotal = totalTransport + totalStay + totalFood + totalActivities + totalMisc;
  const perPersonCost = Math.round(grandTotal / travelers);

  const applyPreset = (type) => {
    if (type === 'student') {
      setTransportCost(600);
      setFoodCostDaily(300);
      setStayCostDaily(600);
      setActivitiesCost(300);
      setMiscCost(200);
    } else if (type === 'standard') {
      setTransportCost(1400);
      setFoodCostDaily(600);
      setStayCostDaily(1500);
      setActivitiesCost(800);
      setMiscCost(500);
    } else if (type === 'comfort') {
      setTransportCost(3000);
      setFoodCostDaily(1200);
      setStayCostDaily(3500);
      setActivitiesCost(1500);
      setMiscCost(1000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 px-3.5 py-1 rounded-full text-xs font-bold">
          <Calculator className="w-3.5 h-3.5" />
          <span>Interactive Cost Calculator</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
          Estimate Your Karnataka Trip Cost
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          Calculate dynamic, itemized travel expenses for Karnataka circuits with customized transport, local food, stay tiers, and adventure activities.
        </p>
      </div>

      {/* Preset Tiers */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className="text-xs text-slate-400 font-semibold">Quick Presets:</span>
        <button
          onClick={() => applyPreset('student')}
          className="px-4 py-1.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition-colors"
        >
          🎒 Student / Backpacker
        </button>
        <button
          onClick={() => applyPreset('standard')}
          className="px-4 py-1.5 rounded-xl text-xs font-bold bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 transition-colors"
        >
          🚗 Standard Family
        </button>
        <button
          onClick={() => applyPreset('comfort')}
          className="px-4 py-1.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 transition-colors"
        >
          ✨ Comfort / Heritage
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
        
        {/* Left Form: Inputs & Sliders (7 Cols) */}
        <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
          
          {/* Travelers & Duration */}
          <div className="grid grid-cols-2 gap-4 pb-6 border-b border-slate-800">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                <Users className="w-3.5 h-3.5 text-amber-400" />
                <span>Number of Travelers</span>
              </label>
              <select
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2.5 px-3 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-400"
              >
                {[1, 2, 3, 4, 5, 6, 8, 10].map(n => (
                  <option key={n} value={n}>{n} {n === 1 ? 'Solo Traveler' : `${n} People`}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>Trip Duration</span>
              </label>
              <select
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2.5 px-3 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-400"
              >
                {[1, 2, 3, 4, 5, 7].map(d => (
                  <option key={d} value={d}>{d} {d === 1 ? 'Day (Day Trip)' : `${d} Days`}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Sliders for components */}
          <div className="space-y-5">
            
            {/* Transport Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium text-slate-200">
                <span className="flex items-center space-x-1.5">
                  <Car className="w-3.5 h-3.5 text-amber-400" />
                  <span>Transport & Fuel (Total):</span>
                </span>
                <span className="font-bold text-amber-400">{formatCurrency(transportCost)}</span>
              </div>
              <input
                type="range"
                min="200"
                max="8000"
                step="200"
                value={transportCost}
                onChange={(e) => setTransportCost(Number(e.target.value))}
                className="w-full accent-amber-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 block">Public Bus (₹200 - ₹500) • Self Drive Fuel (₹1200 - ₹2500) • Rental Cab (₹3500+)</span>
            </div>

            {/* Food Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium text-slate-200">
                <span className="flex items-center space-x-1.5">
                  <Utensils className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Food & Dining (Per person / day):</span>
                </span>
                <span className="font-bold text-emerald-400">{formatCurrency(foodCostDaily)}</span>
              </div>
              <input
                type="range"
                min="200"
                max="2500"
                step="100"
                value={foodCostDaily}
                onChange={(e) => setFoodCostDaily(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 block">Local Darshini / Khanavali (₹250) • Standard Restaurant (₹500 - ₹800) • Fine Dining (₹1500+)</span>
            </div>

            {/* Stay Slider */}
            {days > 1 && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium text-slate-200">
                  <span className="flex items-center space-x-1.5">
                    <BedDouble className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Night Stay (Per room / night):</span>
                  </span>
                  <span className="font-bold text-indigo-400">{formatCurrency(stayCostDaily)}</span>
                </div>
                <input
                  type="range"
                  min="500"
                  max="6000"
                  step="250"
                  value={stayCostDaily}
                  onChange={(e) => setStayCostDaily(Number(e.target.value))}
                  className="w-full accent-indigo-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
                />
                <span className="text-[10px] text-slate-500 block">Hostel / Dorm (₹500) • Homestay / KSTDC Mayura (₹1200 - ₹2000) • Luxury Resort (₹3500+)</span>
              </div>
            )}

            {/* Activities Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium text-slate-200">
                <span className="flex items-center space-x-1.5">
                  <Ticket className="w-3.5 h-3.5 text-rose-400" />
                  <span>Entry & Activities (Per person):</span>
                </span>
                <span className="font-bold text-rose-400">{formatCurrency(activitiesCost)}</span>
              </div>
              <input
                type="range"
                min="50"
                max="3500"
                step="100"
                value={activitiesCost}
                onChange={(e) => setActivitiesCost(Number(e.target.value))}
                className="w-full accent-rose-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 block">Garden / Monument Entry (₹50 - ₹150) • Certified Guide (₹400) • Rafting / Safari (₹1500+)</span>
            </div>

            {/* Misc & Souvenirs */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-medium text-slate-200">
                <span className="flex items-center space-x-1.5">
                  <ShoppingBag className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Souvenirs & Buffer (Per person):</span>
                </span>
                <span className="font-bold text-cyan-400">{formatCurrency(miscCost)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="2500"
                step="100"
                value={miscCost}
                onChange={(e) => setMiscCost(Number(e.target.value))}
                className="w-full accent-cyan-500 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 block">Channapatna toys, Mysore silk, local snacks, hydration buffer</span>
            </div>

          </div>
        </div>

        {/* Right Summary Card (5 Cols) */}
        <div className="lg:col-span-5 space-y-6 sticky top-24">
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-amber-500/40 bg-slate-900/90 shadow-2xl space-y-6">
            
            <div className="border-b border-slate-800 pb-4">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Estimated Total Budget</span>
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-400 mt-1 font-serif">
                {formatCurrency(grandTotal)}
              </div>
              <div className="flex items-center justify-between text-xs text-slate-300 mt-1.5 font-semibold">
                <span>{formatCurrency(perPersonCost)} / person</span>
                <span>{travelers} travelers • {days} days</span>
              </div>
            </div>

            {/* Breakdown item list */}
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-300">
                <span className="text-slate-400">🚗 Transport & Fuel:</span>
                <span className="font-bold">{formatCurrency(totalTransport)}</span>
              </div>
              {days > 1 && (
                <div className="flex justify-between text-slate-300">
                  <span className="text-slate-400">🏨 Night Accommodation:</span>
                  <span className="font-bold">{formatCurrency(totalStay)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-300">
                <span className="text-slate-400">🍲 Meals & Refreshments:</span>
                <span className="font-bold">{formatCurrency(totalFood)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span className="text-slate-400">🎟️ Activities & Entry Tickets:</span>
                <span className="font-bold">{formatCurrency(totalActivities)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span className="text-slate-400">🛍️ Souvenirs & Emergency Buffer:</span>
                <span className="font-bold">{formatCurrency(totalMisc)}</span>
              </div>
            </div>

            {/* Progress visual */}
            <div className="w-full h-3 rounded-full overflow-hidden flex bg-slate-800">
              <div style={{ width: `${(totalTransport / grandTotal) * 100}%` }} className="bg-amber-500 h-full" title="Transport"></div>
              <div style={{ width: `${(totalStay / grandTotal) * 100}%` }} className="bg-indigo-500 h-full" title="Stay"></div>
              <div style={{ width: `${(totalFood / grandTotal) * 100}%` }} className="bg-emerald-500 h-full" title="Food"></div>
              <div style={{ width: `${(totalActivities / grandTotal) * 100}%` }} className="bg-rose-500 h-full" title="Activities"></div>
              <div style={{ width: `${(totalMisc / grandTotal) * 100}%` }} className="bg-cyan-500 h-full" title="Misc"></div>
            </div>

            {/* Link to Planner */}
            <div className="pt-2">
              <Link
                to={'/planner?budget=' + grandTotal + '&days=' + days}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm py-3.5 rounded-xl shadow-lg flex items-center justify-center space-x-2 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Plan Trip with ₹{grandTotal} Budget ➔</span>
              </Link>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
