import React, { useEffect, useState } from 'react';
import { 
  ShieldCheck, Plus, Edit2, Trash2, Database, 
  RotateCcw, CheckCircle2, MapPin, DollarSign, Award, 
  FileText, MessageSquare, BarChart, X 
} from 'lucide-react';
import { api } from '../api/client';
import { formatCurrency } from '../utils/formatters';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [destinations, setDestinations] = useState([]);
  const [surveys, setSurveys] = useState([]);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('destinations');

  // Edit / Create Destination Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDest, setEditingDest] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    district: 'Bengaluru Urban',
    categories: 'Nature, Adventure',
    short_description: '',
    detailed_description: '',
    why_visit: '',
    best_time_to_visit: 'October to March',
    suggested_duration: 'Half Day (3-4 Hours)',
    approx_budget_inr: 800,
    distance_from_bengaluru_km: 50,
    hero_image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    latitude: 12.9716,
    longitude: 77.5946,
    google_maps_url: 'https://maps.google.com',
    rating: 4.7,
    is_field_study: false,
    field_study_notes: ''
  });

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    try {
      setLoading(true);
      const [adminStats, dests, surveyList, tripList] = await Promise.all([
        api.getAdminStats().catch(() => null),
        api.getDestinations({ sort_by: 'name' }),
        api.getSurveys().catch(() => []),
        api.getTrips().catch(() => [])
      ]);
      setStats(adminStats);
      setDestinations(dests);
      setSurveys(surveyList);
      setTrips(tripList);
    } catch (err) {
      console.error('Failed to load admin data', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenCreate = () => {
    setEditingDest(null);
    setFormData({
      name: '',
      slug: '',
      district: 'Bengaluru Urban',
      categories: 'Nature, Adventure',
      short_description: '',
      detailed_description: '',
      why_visit: '',
      best_time_to_visit: 'October to March',
      suggested_duration: 'Half Day (3-4 Hours)',
      approx_budget_inr: 800,
      distance_from_bengaluru_km: 50,
      hero_image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      latitude: 12.9716,
      longitude: 77.5946,
      google_maps_url: 'https://maps.google.com',
      rating: 4.7,
      is_field_study: false,
      field_study_notes: ''
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (dest) => {
    setEditingDest(dest);
    setFormData({
      name: dest.name,
      slug: dest.slug,
      district: dest.district,
      categories: dest.categories,
      short_description: dest.short_description,
      detailed_description: dest.detailed_description,
      why_visit: dest.why_visit,
      best_time_to_visit: dest.best_time_to_visit,
      suggested_duration: dest.suggested_duration,
      approx_budget_inr: dest.approx_budget_inr,
      distance_from_bengaluru_km: dest.distance_from_bengaluru_km,
      hero_image: dest.hero_image,
      latitude: dest.latitude,
      longitude: dest.longitude,
      google_maps_url: dest.google_maps_url,
      rating: dest.rating || 4.7,
      is_field_study: Boolean(dest.is_field_study),
      field_study_notes: dest.field_study_notes || ''
    });
    setModalOpen(true);
  };

  const handleDeleteDest = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete destination "${name}"?`)) return;
    try {
      await api.deleteDestination(id);
      loadAllData();
    } catch (err) {
      alert('Failed to delete destination');
    }
  };

  const handleSaveDestination = async (e) => {
    e.preventDefault();
    try {
      if (editingDest) {
        await api.updateDestination(editingDest.id, formData);
      } else {
        await api.createDestination(formData);
      }
      setModalOpen(false);
      loadAllData();
    } catch (err) {
      alert('Failed to save destination. Slug might already exist.');
    }
  };

  const handleResetDemoData = async () => {
    if (!window.confirm('Reset database to initial 12 field study destinations and baseline survey feedback?')) return;
    try {
      await api.resetDemoData();
      alert('Database reset successfully!');
      loadAllData();
    } catch (err) {
      alert('Reset failed');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Academic Control Center</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white font-serif">
            Tourism Administration & Data Panel
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage destination records (CRUD), inspect user feedback surveys, and review generated tourist trips.
          </p>
        </div>

        <button
          onClick={handleResetDemoData}
          className="bg-slate-900 hover:bg-slate-800 text-amber-400 border border-amber-500/30 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center space-x-1.5 transition-colors self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Initial 12 Sites</span>
        </button>
      </div>

      {/* Metrics Row */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="glass-card p-5 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Total Destinations</span>
            <span className="text-2xl font-extrabold text-white mt-1 block">{stats.total_destinations}</span>
            <span className="text-[10px] text-amber-400">{stats.field_study_count} Field Study Sites</span>
          </div>

          <div className="glass-card p-5 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Districts Covered</span>
            <span className="text-2xl font-extrabold text-white mt-1 block">{stats.districts_covered}</span>
            <span className="text-[10px] text-slate-400">Across Karnataka</span>
          </div>

          <div className="glass-card p-5 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Survey Responses</span>
            <span className="text-2xl font-extrabold text-white mt-1 block">{stats.total_surveys}</span>
            <span className="text-[10px] text-emerald-400">Community Verified</span>
          </div>

          <div className="glass-card p-5 rounded-2xl border border-slate-800">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Saved Tourist Trips</span>
            <span className="text-2xl font-extrabold text-white mt-1 block">{stats.total_saved_trips}</span>
            <span className="text-[10px] text-slate-400">Avg ₹{stats.average_destination_budget_inr} budget</span>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex items-center space-x-2 border-b border-slate-800 pb-2 text-xs font-bold">
        <button
          onClick={() => setActiveTab('destinations')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'destinations'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Destinations Management ({destinations.length})
        </button>
        <button
          onClick={() => setActiveTab('surveys')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'surveys'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Survey Responses ({surveys.length})
        </button>
        <button
          onClick={() => setActiveTab('trips')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'trips'
              ? 'bg-amber-500 text-slate-950 shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          User Saved Trips ({trips.length})
        </button>
      </div>

      {/* TAB 1: DESTINATIONS */}
      {activeTab === 'destinations' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">Destination Database Records</h3>
            <button
              onClick={handleOpenCreate}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:bg-amber-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-xl flex items-center space-x-1.5 shadow-md"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Destination</span>
            </button>
          </div>

          <div className="glass-card rounded-3xl border border-slate-800 overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-900/90 text-slate-400 uppercase text-[10px] font-bold tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">District</th>
                    <th className="p-4">Categories</th>
                    <th className="p-4">Budget</th>
                    <th className="p-4">Distance</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {destinations.map((d) => (
                    <tr key={d.id || d.slug} className="hover:bg-slate-800/40 transition-colors">
                      <td className="p-4 font-bold text-white flex items-center space-x-2.5">
                        <img
                          src={d.hero_image}
                          alt=""
                          className="w-8 h-8 rounded-lg object-cover bg-slate-800 shrink-0"
                        />
                        <div>
                          <span>{d.name}</span>
                          {d.is_field_study && (
                            <span className="block text-[9px] text-amber-400 font-semibold">Field Study Site</span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-slate-300">{d.district}</td>
                      <td className="p-4 max-w-[200px] truncate text-slate-400">{d.categories}</td>
                      <td className="p-4 font-semibold text-amber-400">{formatCurrency(d.approx_budget_inr)}</td>
                      <td className="p-4 text-slate-300">{d.distance_from_bengaluru_km} km</td>
                      <td className="p-4 text-right space-x-2 shrink-0">
                        <button
                          onClick={() => handleOpenEdit(d)}
                          className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors"
                          title="Edit Destination"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteDest(d.id, d.name)}
                          className="p-1.5 bg-slate-800 hover:bg-rose-900/60 text-rose-400 rounded-lg transition-colors"
                          title="Delete Destination"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SURVEYS */}
      {activeTab === 'surveys' && (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-white">Visitor Survey & Feedback Records</h3>
          <div className="glass-card rounded-3xl border border-slate-800 overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-900/90 text-slate-400 uppercase text-[10px] font-bold tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="p-4">Destination</th>
                    <th className="p-4">Visitor</th>
                    <th className="p-4">Source Channel</th>
                    <th className="p-4">Liked Most</th>
                    <th className="p-4">Promotion Status</th>
                    <th className="p-4">Suggestions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {surveys.map((s, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                      <td className="p-4 font-bold text-white">{s.destination_visited}</td>
                      <td className="p-4 text-slate-300">{s.visitor_type}</td>
                      <td className="p-4 text-slate-400">{s.source_channel}</td>
                      <td className="p-4 max-w-[200px] truncate text-slate-200 italic">"{s.liked_most}"</td>
                      <td className="p-4">
                        <span className="bg-amber-500/10 text-amber-300 px-2 py-0.5 rounded text-[10px] font-semibold border border-amber-500/20">
                          {s.is_promoted_enough}
                        </span>
                      </td>
                      <td className="p-4 max-w-[220px] truncate text-slate-300">{s.improvement_suggestions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SAVED TRIPS */}
      {activeTab === 'trips' && (
        <div className="space-y-4">
          <h3 className="text-base font-bold text-white">Generated & Saved Tourist Trips</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trips.map((t, idx) => (
              <div key={idx} className="glass-card p-5 rounded-2xl border border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-sm text-white line-clamp-1">{t.title}</h4>
                  <span className="text-amber-400 font-bold">{formatCurrency(t.approx_budget)}</span>
                </div>
                <p className="text-slate-400">
                  {t.total_days} Days • {t.starting_location} Start • {t.interest}
                </p>
                <div className="text-[10px] text-slate-500 font-mono pt-2 border-t border-slate-800">
                  Saved by {t.traveler_name}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Edit/Create Destination Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in max-h-[90vh] overflow-y-auto space-y-5">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-lg font-bold text-white">
                {editingDest ? 'Edit Destination: ' + editingDest.name : 'Add New Karnataka Destination'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveDestination} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-300">Destination Name:</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value, slug: formData.slug || e.target.value.toLowerCase().replace(/ /g, '-').replace(/'/g, '') })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-400"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-300">URL Slug:</label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-400"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-300">District:</label>
                  <input
                    type="text"
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-400"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-300">Categories (comma-separated):</label>
                  <input
                    type="text"
                    value={formData.categories}
                    onChange={(e) => setFormData({ ...formData, categories: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-400"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-300">Short Description:</label>
                <textarea
                  value={formData.short_description}
                  onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                  rows={2}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-400"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-300">Detailed Description:</label>
                <textarea
                  value={formData.detailed_description}
                  onChange={(e) => setFormData({ ...formData, detailed_description: e.target.value })}
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-400"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-300">Approx. Budget (₹):</label>
                  <input
                    type="number"
                    value={formData.approx_budget_inr}
                    onChange={(e) => setFormData({ ...formData, approx_budget_inr: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-400"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-300">Distance from BLR (km):</label>
                  <input
                    type="number"
                    value={formData.distance_from_bengaluru_km}
                    onChange={(e) => setFormData({ ...formData, distance_from_bengaluru_km: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-400"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-300">Rating (1 - 5):</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-300">Hero Image URL:</label>
                <input
                  type="url"
                  value={formData.hero_image}
                  onChange={(e) => setFormData({ ...formData, hero_image: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-400"
                  required
                />
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-500 text-slate-950 font-bold rounded-xl hover:bg-amber-400 shadow-md"
                >
                  Save Record
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
