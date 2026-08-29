import React, { useState } from 'react';
import { Award, CheckCircle2, Lightbulb, Target, TrendingUp, X } from 'lucide-react';

export default function AcademicBanner() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-amber-500/30 rounded-2xl p-4 sm:p-6 shadow-xl relative overflow-hidden my-6">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-start space-x-3.5">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="bg-amber-500 text-slate-950 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded">AICTE Innovation Project</span>
                <span className="text-xs text-amber-400 font-semibold">Student Field Study</span>
              </div>
              <h3 className="text-base font-bold text-white mt-1">Karnataka Tourism Promotion – Innovative Digital Approach</h3>
              <p className="text-xs text-slate-300 mt-0.5 max-w-2xl">
                Addressing discovery barriers, algorithmic travel planning, and sustainable promotion of 12 field-researched Karnataka destinations.
              </p>
            </div>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="shrink-0 bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-amber-300 border border-amber-500/40 text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm"
          >
            View Academic Framework ➔
          </button>
        </div>
      </div>

      {/* Academic Framework Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Award className="w-4 h-4" />
              <span>AICTE Academic Demonstration</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Karnataka Tourism Promotion: Problem, Solution & Impact
            </h2>
            <p className="text-xs text-slate-400 mb-6">
              Research project presenting a modern technological approach to overcome tourism friction and boost regional Karnataka economy.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Problem */}
              <div className="bg-slate-950 p-4 rounded-xl border border-red-500/30 space-y-2">
                <div className="flex items-center space-x-2 text-red-400 font-bold text-sm">
                  <Target className="w-4 h-4" />
                  <span>The Problem</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Tourists face difficulty discovering lesser-known historical/nature gems, comparing regional attractions, verifying travel options, and creating realistic multi-day itineraries matched to their exact budget and interests.
                </p>
              </div>

              {/* Solution */}
              <div className="bg-slate-950 p-4 rounded-xl border border-amber-500/30 space-y-2">
                <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
                  <Lightbulb className="w-4 h-4" />
                  <span>Our Innovation</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  A unified full-stack platform featuring a multi-factor recommendation engine, geographic day-wise clustering, verified field-study destination records, QR mobile guides, and interactive budget calculation.
                </p>
              </div>

              {/* Impact */}
              <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/30 space-y-2">
                <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span>The Impact</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Promotes lesser-known heritage spots, empowers local homestays and guides, encourages responsible waste-free travel, and makes Karnataka tourism information digitally accessible.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setModalOpen(false)}
                className="bg-amber-500 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-amber-400 transition-colors"
              >
                Close & Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
