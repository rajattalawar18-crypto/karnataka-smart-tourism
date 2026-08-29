import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Link } from 'react-router-dom';
import L from 'leaflet';
import { MapPin, Navigation, ExternalLink, Star } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

// Fix standard Leaflet default marker icons for Webpack/Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom Karnataka styled pin icon
const createCustomIcon = (isSelected = false) => {
  return L.divIcon({
    className: 'custom-leaflet-pin',
    html: `<div style="
      background: ${isSelected ? '#DC2626' : '#F59E0B'};
      color: #0F172A;
      width: 32px;
      height: 32px;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 10px rgba(0,0,0,0.5);
      border: 2px solid #FFFFFF;
    ">
      <div style="
        transform: rotate(45deg);
        font-weight: 800;
        font-size: 13px;
      ">📍</div>
    </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });
};

export default function MapView({ destinations = [], selectedSlug = null, center = [13.6, 76.2], zoom = 7, height = '500px' }) {
  const [activeDest, setActiveDest] = useState(null);

  useEffect(() => {
    if (selectedSlug && destinations.length > 0) {
      const match = destinations.find(d => d.slug === selectedSlug);
      if (match) setActiveDest(match);
    }
  }, [selectedSlug, destinations]);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl" style={{ height }}>
      <MapContainer
        center={activeDest ? [activeDest.latitude, activeDest.longitude] : center}
        zoom={activeDest ? 10 : zoom}
        scrollWheelZoom={false}
        className="w-full h-full z-10"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {destinations.map((dest) => (
          <Marker
            key={dest.id || dest.slug}
            position={[dest.latitude, dest.longitude]}
            icon={createCustomIcon(dest.slug === selectedSlug)}
            eventHandlers={{
              click: () => setActiveDest(dest),
            }}
          >
            <Popup className="custom-map-popup">
              <div className="p-1 max-w-[240px] text-slate-100">
                <img
                  src={dest.hero_image}
                  alt={dest.name}
                  className="w-full h-24 object-cover rounded-lg mb-2"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80';
                  }}
                />
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">{dest.district}</span>
                  <div className="flex items-center text-xs font-bold text-amber-400">
                    <Star className="w-3 h-3 fill-amber-400 mr-0.5" />
                    {dest.rating || 4.7}
                  </div>
                </div>
                <h4 className="font-bold text-sm text-white line-clamp-1 mt-0.5">{dest.name}</h4>
                <p className="text-[11px] text-slate-300 line-clamp-2 my-1">{dest.short_description}</p>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-200 mt-2 pt-2 border-t border-slate-700">
                  <span>{formatCurrency(dest.approx_budget_inr)}</span>
                  <Link
                    to={`/destination/${dest.slug}`}
                    className="text-amber-400 hover:text-amber-300 font-bold text-[11px] underline"
                  >
                    View Guide ➔
                  </Link>
                </div>
                <div className="mt-2 pt-1 border-t border-slate-700/50">
                  <a
                    href={dest.google_maps_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[10px] text-slate-400 hover:text-white flex items-center justify-center space-x-1"
                  >
                    <ExternalLink className="w-2.5 h-2.5" />
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Floating Info Overlay */}
      <div className="absolute bottom-3 left-3 z-[1000] bg-slate-950/85 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-800 text-xs text-slate-300 hidden sm:flex items-center space-x-2 pointer-events-none">
        <Navigation className="w-4 h-4 text-amber-400 shrink-0" />
        <span>Click any pin to inspect destination, budget & direct routing.</span>
      </div>
    </div>
  );
}
