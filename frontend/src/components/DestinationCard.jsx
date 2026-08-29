import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, DollarSign, Star, QrCode, Plus, Check, Heart } from 'lucide-react';
import { formatCurrency, formatDistance, getCategoryBadgeColor } from '../utils/formatters';
import { getFavorites, toggleFavorite } from '../utils/storage';
import QRModal from './QRModal';

export default function DestinationCard({ destination, onAddToTrip, isAdded = false }) {
  const [qrOpen, setQrOpen] = useState(false);
  const [isFav, setIsFav] = useState(() => getFavorites().includes(destination.slug));

  const handleFav = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const updated = toggleFavorite(destination.slug);
    setIsFav(updated.includes(destination.slug));
  };

  const categories = (destination.categories || '').split(',').map(c => c.trim()).filter(Boolean);

  return (
    <>
      <div className="glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col group relative">
        {/* Card Image Header */}
        <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-800">
          <img
            src={destination.hero_image}
            alt={destination.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

          {/* District Badge */}
          <div className="absolute top-3 left-3 flex items-center space-x-1.5 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700/50 text-[11px] font-medium text-slate-200">
            <MapPin className="w-3 h-3 text-amber-400" />
            <span>{destination.district}</span>
          </div>

          {/* Action buttons on image (Bookmark & QR) */}
          <div className="absolute top-3 right-3 flex items-center space-x-1.5">
            <button
              onClick={() => setQrOpen(true)}
              title="Generate QR Guide"
              className="w-8 h-8 rounded-lg bg-slate-950/80 backdrop-blur-md border border-slate-700/50 flex items-center justify-center text-slate-300 hover:text-amber-400 hover:bg-slate-900 transition-colors"
            >
              <QrCode className="w-4 h-4" />
            </button>
            <button
              onClick={handleFav}
              title={isFav ? "Remove Favorite" : "Save Favorite"}
              className={
                "w-8 h-8 rounded-lg backdrop-blur-md border flex items-center justify-center transition-colors " +
                (isFav 
                  ? "bg-rose-500/90 text-white border-rose-400 shadow-sm shadow-rose-500/40" 
                  : "bg-slate-950/80 text-slate-300 border-slate-700/50 hover:text-rose-400 hover:bg-slate-900")
              }
            >
              <Heart className={"w-4 h-4 " + (isFav ? "fill-white" : "")} />
            </button>
          </div>

          {/* Rating Badge */}
          <div className="absolute bottom-3 left-3 flex items-center space-x-1 bg-amber-500/90 text-slate-950 px-2 py-0.5 rounded-md font-bold text-xs shadow-md">
            <Star className="w-3.5 h-3.5 fill-slate-950" />
            <span>{destination.rating || 4.7}</span>
          </div>

          {/* Distance Indicator */}
          {destination.distance_from_bengaluru_km !== undefined && (
            <div className="absolute bottom-3 right-3 text-[11px] font-medium text-slate-300 bg-slate-950/70 backdrop-blur-sm px-2 py-0.5 rounded">
              {destination.distance_from_bengaluru_km} km away
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
          <div>
            {/* Category Chips */}
            <div className="flex flex-wrap gap-1.5 mb-2">
              {categories.slice(0, 3).map((cat, idx) => (
                <span
                  key={idx}
                  className={"text-[10px] px-2 py-0.5 rounded-md border font-semibold " + getCategoryBadgeColor(cat)}
                >
                  {cat}
                </span>
              ))}
              {categories.length > 3 && (
                <span className="text-[10px] text-slate-400 self-center">+{categories.length - 3}</span>
              )}
            </div>

            {/* Title */}
            <Link to={'/destination/' + destination.slug}>
              <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                {destination.name}
              </h3>
            </Link>

            {/* Short Description */}
            <p className="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
              {destination.short_description}
            </p>
          </div>

          {/* Footer details: Budget, Duration, CTA */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
            <div>
              <span className="text-[10px] text-slate-500 block uppercase font-bold tracking-wider">Est. Budget</span>
              <span className="text-xs sm:text-sm font-bold text-amber-400">
                {formatCurrency(destination.approx_budget_inr)}
                <span className="text-[10px] text-slate-400 font-normal"> / person</span>
              </span>
            </div>

            <div className="flex items-center space-x-2">
              {onAddToTrip && (
                <button
                  onClick={() => onAddToTrip(destination)}
                  className={
                    "p-2 rounded-xl text-xs font-semibold flex items-center transition-all " +
                    (isAdded
                      ? "bg-emerald-500 text-slate-950"
                      : "bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white border border-slate-700")
                  }
                  title={isAdded ? "Added to current trip" : "Add to Trip"}
                >
                  {isAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </button>
              )}

              <Link
                to={'/destination/' + destination.slug}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-3.5 py-2 rounded-xl transition-colors shadow-sm"
              >
                Details ➔
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* QR Modal */}
      {qrOpen && (
        <QRModal
          destination={destination}
          onClose={() => setQrOpen(false)}
        />
      )}
    </>
  );
}
