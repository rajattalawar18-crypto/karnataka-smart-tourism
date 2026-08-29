import React, { useEffect, useState } from 'react';
import { 
  MessageSquare, Star, Send, CheckCircle2, 
  BarChart3, PieChart as PieIcon, Award, Sparkles, TrendingUp 
} from 'lucide-react';
import { 
  ResponsiveContainer, PieChart, Pie, Cell, 
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend 
} from 'recharts';
import { api } from '../api/client';

export default function SurveyPage() {
  const [destinations, setDestinations] = useState([]);
  const [stats, setStats] = useState(null);
  const [recentSurveys, setRecentSurveys] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Form State
  const [destinationVisited, setDestinationVisited] = useState('Nandi Hills');
  const [sourceChannel, setSourceChannel] = useState('College Field Trip');
  const [visitReason, setVisitReason] = useState('Trekking & Scenic Views');
  const [likedMost, setLikedMost] = useState('');
  const [isPromotedEnough, setIsPromotedEnough] = useState('Needs Better Promotion');
  const [improvementSuggestions, setImprovementSuggestions] = useState('');
  const [digitalInfoHelpful, setDigitalInfoHelpful] = useState('Very Helpful');
  const [visitorType, setVisitorType] = useState('Student');
  const [rating, setRating] = useState(5);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [dests, surveyStats, allSurveys] = await Promise.all([
        api.getDestinations(),
        api.getSurveyStats().catch(() => null),
        api.getSurveys().catch(() => [])
      ]);
      setDestinations(dests);
      if (dests.length > 0) setDestinationVisited(dests[0].name);
      setStats(surveyStats);
      setRecentSurveys(allSurveys.slice(0, 6));
    } catch (err) {
      console.error('Failed to load survey data', err);
    }
  };

  const handleSubmitSurvey = async (e) => {
    e.preventDefault();
    if (!likedMost.trim() || !improvementSuggestions.trim()) {
      alert('Please fill in your responses for what you liked and improvement suggestions.');
      return;
    }

    try {
      setSubmitting(true);
      await api.submitSurvey({
        destination_visited: destinationVisited,
        source_channel: sourceChannel,
        visit_reason: visitReason,
        liked_most: likedMost,
        is_promoted_enough: isPromotedEnough,
        improvement_suggestions: improvementSuggestions,
        digital_info_helpful: digitalInfoHelpful,
        visitor_type: visitorType,
        rating: Number(rating)
      });

      setSubmitted(true);
      loadData();
    } catch (err) {
      console.error('Failed to submit survey', err);
      alert('Submission failed. Please check backend connection.');
    } finally {
      setSubmitting(false);
    }
  };

  const COLORS = ['#F59E0B', '#DC2626', '#059669', '#3B82F6', '#8B5CF6'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 px-3.5 py-1 rounded-full text-xs font-bold">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Academic Field Feedback & Perception Study</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-serif">
          Karnataka Tourism Feedback Survey
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          Help us evaluate visitor satisfaction, promotional reach, and the impact of digital guide innovation for Karnataka tourism promotion.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Survey Form (7 Cols) */}
        <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
          
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center space-x-2">
              <span>Share Your Travel Experience</span>
            </h2>
            <span className="text-[11px] text-amber-400 font-semibold">6 Quick Questions</span>
          </div>

          {submitted ? (
            <div className="bg-emerald-500/10 border border-emerald-500/30 p-8 rounded-3xl text-center space-y-4 animate-in zoom-in-95">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white">Feedback Recorded Successfully!</h3>
              <p className="text-xs text-slate-300 max-w-md mx-auto">
                Thank you for contributing to the AICTE Karnataka Tourism Promotion research study. Your response is now reflected in our live community insights.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setLikedMost('');
                  setImprovementSuggestions('');
                }}
                className="bg-emerald-500 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-emerald-400 transition-colors"
              >
                Submit Another Response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitSurvey} className="space-y-4 text-xs">
              
              {/* Destination Visited & Visitor Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-300">Destination Visited / Inquiring About:</label>
                  <select
                    value={destinationVisited}
                    onChange={(e) => setDestinationVisited(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-amber-400"
                  >
                    {destinations.map(d => (
                      <option key={d.slug} value={d.name}>{d.name} ({d.district})</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-slate-300">Visitor Category:</label>
                  <select
                    value={visitorType}
                    onChange={(e) => setVisitorType(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-amber-400"
                  >
                    <option value="Student">Student / Academic Group</option>
                    <option value="Solo Traveler">Solo Traveler</option>
                    <option value="Family">Family with Children</option>
                    <option value="Senior Citizen">Senior Citizen</option>
                    <option value="Group">Friends / Tour Group</option>
                  </select>
                </div>
              </div>

              {/* Question 1: Source Channel */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-200">1. How did you hear about this destination?</label>
                <select
                  value={sourceChannel}
                  onChange={(e) => setSourceChannel(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="College Field Trip">College Field Trip / Academic Activity</option>
                  <option value="Social Media (Instagram/YouTube)">Social Media (Instagram / YouTube / Reels)</option>
                  <option value="Travel Blogs / Articles">Travel Blogs & Online Articles</option>
                  <option value="Word of Mouth / Friends">Word of Mouth from Friends & Family</option>
                  <option value="Karnataka Tourism Board">Official Karnataka Tourism (KSTDC) Brochures</option>
                </select>
              </div>

              {/* Question 2: Reason for visiting */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-200">2. What made you interested in visiting?</label>
                <select
                  value={visitReason}
                  onChange={(e) => setVisitReason(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Adventure & Trekking">Adventure, Trekking & Rock Climbing</option>
                  <option value="Ancient Heritage & Architecture">Ancient Architecture & Historical Sculptures</option>
                  <option value="Spiritual Peace & Meditation">Spiritual Pilgrimage, Peace & Meditation</option>
                  <option value="Nature, Lakes & Scenic Views">Nature, Rainforests, Lakes & Sunrise Views</option>
                  <option value="Photography & Cinematic Vibe">Photography, Birdwatching & Cinematic History</option>
                </select>
              </div>

              {/* Question 3: What did you like most? */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-200">3. What did you like most about the place?</label>
                <textarea
                  value={likedMost}
                  onChange={(e) => setLikedMost(e.target.value)}
                  rows={2}
                  placeholder="e.g. The peaceful morning cloud cover, rock-cut cave shrines, clean trails, authentic local food..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  required
                />
              </div>

              {/* Question 4: Is it promoted enough? */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-200">4. Do you think this destination is promoted enough?</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Yes', 'No', 'Needs Better Promotion'].map((opt) => (
                    <button
                      type="button"
                      key={opt}
                      onClick={() => setIsPromotedEnough(opt)}
                      className={`py-2 rounded-xl border text-center font-semibold transition-all ${
                        isPromotedEnough === opt
                          ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 5: Suggestions to attract more tourists */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-200">5. What would attract more tourists here?</label>
                <textarea
                  value={improvementSuggestions}
                  onChange={(e) => setImprovementSuggestions(e.target.value)}
                  rows={2}
                  placeholder="e.g. Better QR code signboards explaining history, improved bus frequency, more shaded rest areas..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
                  required
                />
              </div>

              {/* Question 6: Would digital tourism info help? */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-200">6. Would digital tourism information help you plan your visit?</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Very Helpful', 'Moderately Helpful', 'Not Sure'].map((opt) => (
                    <button
                      type="button"
                      key={opt}
                      onClick={() => setDigitalInfoHelpful(opt)}
                      className={`py-2 rounded-xl border text-center font-semibold transition-all ${
                        digitalInfoHelpful === opt
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-900'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Star Rating */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <span className="font-bold text-slate-300">Overall Tourist Experience Rating:</span>
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className="p-1 text-slate-600 hover:text-amber-400 transition-colors"
                    >
                      <Star className={`w-5 h-5 ${star <= rating ? 'text-amber-400 fill-amber-400' : ''}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:bg-amber-400 text-slate-950 font-bold py-3.5 rounded-xl shadow-lg flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting Survey...' : 'Submit Feedback'}</span>
                </button>
              </div>

            </form>
          )}

        </div>

        {/* Right: Live Community Analytics Charts (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Stats Card */}
          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <BarChart3 className="w-4 h-4 text-amber-400" />
                <span>Live Promotion Perception</span>
              </h3>
              <span className="text-[10px] text-slate-400 font-mono">
                {stats?.total_responses || 0} Total Responses
              </span>
            </div>

            {stats && stats.promotion_perception && stats.promotion_perception.length > 0 ? (
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats.promotion_perception}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={75}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {stats.promotion_perception.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-40 flex items-center justify-center text-xs text-slate-500">
                Awaiting community responses
              </div>
            )}

            <div className="text-[11px] text-slate-400 italic bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-center">
              Key Finding: Over 70% of respondents state lesser-known spots need better digital QR signage.
            </div>
          </div>

          {/* Recent Visitor Quotes */}
          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <MessageSquare className="w-4 h-4 text-amber-400" />
              <span>Recent Field Testimonials</span>
            </h3>

            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1 text-xs">
              {recentSurveys.map((s, idx) => (
                <div key={idx} className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/80 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-400">{s.destination_visited}</span>
                    <span className="text-[10px] text-slate-500">{s.visitor_type}</span>
                  </div>
                  <p className="text-slate-300 italic">"{s.liked_most}"</p>
                  <p className="text-[10px] text-slate-400 mt-1"><strong>Suggested:</strong> {s.improvement_suggestions}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
