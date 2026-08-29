import React, { useState, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Share2, Smartphone, Check, ExternalLink, MapPin } from 'lucide-react';

export default function QRModal({ destination, onClose }) {
  const [copied, setCopied] = useState(false);
  const qrRef = useRef(null);

  const destinationUrl = `${window.location.origin}/destination/${destination.slug}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(destinationUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-sm w-full p-6 shadow-2xl relative text-center animate-in fade-in zoom-in-95">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3">
          <Smartphone className="w-6 h-6" />
        </div>

        <div className="text-[11px] uppercase font-bold tracking-wider text-amber-400">Digital Tourism Guide</div>
        <h3 className="text-lg font-bold text-white mt-0.5">{destination.name}</h3>
        <p className="text-xs text-slate-400 flex items-center justify-center space-x-1 mt-1">
          <MapPin className="w-3 h-3 text-amber-400" />
          <span>{destination.district}, Karnataka</span>
        </p>

        {/* QR Code Canvas */}
        <div className="my-5 p-4 bg-white rounded-2xl inline-block shadow-lg" ref={qrRef}>
          <QRCodeSVG
            value={destinationUrl}
            size={180}
            level="H"
            includeMargin={true}
            bgColor="#FFFFFF"
            fgColor="#0F172A"
          />
        </div>

        <p className="text-xs text-slate-300 px-2 leading-relaxed">
          Scan on mobile to view touchless on-site visitor guide, emergency contacts, and heritage audio notes.
        </p>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-5">
          <button
            onClick={handleCopy}
            className="flex items-center justify-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold py-2.5 px-3 rounded-xl border border-slate-700 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy Link'}</span>
          </button>

          <a
            href={destinationUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center space-x-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold py-2.5 px-3 rounded-xl transition-colors shadow-sm"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open Page</span>
          </a>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/80 text-[10px] text-slate-500">
          Karnataka Smart Tourism • Touchless QR Guide System
        </div>

      </div>
    </div>
  );
}
