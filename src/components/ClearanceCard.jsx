import React, { useState, useEffect } from 'react';
import ShelfLifeBar from './ShelfLifeBar';

function useCountdown(initialSeconds) {
  const [seconds, setSeconds] = useState(initialSeconds);
  useEffect(() => {
    if (seconds <= 0) return;
    const interval = setInterval(() => setSeconds(s => s - 1), 1000);
    return () => clearInterval(interval);
  }, [seconds]);
  
  const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
  const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return { timeString: `${h}:${m}:${s}` };
}

export default function ClearanceCard({ lot, onBid, onDetails }) {
  const { timeString } = useCountdown(lot.endsInSeconds);
  const isCritical = lot.shelfLifeDays <= 2;
  
  return (
    <div className={`rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col h-full relative group
      ${isCritical ? 'border-2 border-red-critical bg-red-50' : 'border-2 border-amber-shelf bg-amber-50'}
    `}>
      
      {/* Image Area */}
      <div className={`h-48 relative flex items-center justify-center text-7xl select-none overflow-hidden
        ${isCritical ? 'bg-red-100' : 'bg-amber-100'}
      `}>
        {lot.image ? (
          <img src={lot.image} alt={lot.crop} className="w-full h-full object-cover" />
        ) : (
          lot.emoji
        )}
        
        {/* Badges top-left */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          <span className="bg-amber-shelf text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
            Clearance Auction
          </span>
          <span className="bg-charcoal text-white text-[9px] font-bold px-2 py-1 rounded bg-opacity-90 uppercase tracking-wider">
            Bulk Only · Min {lot.minLot}kg
          </span>
        </div>
        
        {isCritical && (
          <div className="absolute top-3 right-3 bg-red-critical text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest animate-pulse shadow-md">
            Critical — {lot.shelfLifeDays} Days Left
          </div>
        )}
      </div>

      <ShelfLifeBar daysLeft={lot.shelfLifeDays} totalShelfLife={lot.totalShelfLife} className="h-2.5" />

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1">
        
        {/* WHY CLEARANCE callout */}
        <div className="bg-amber-shelf/10 border border-amber-shelf/30 rounded-lg p-3 mb-4 text-[11px] italic text-amber-shelf flex gap-2 items-start">
          <span className="not-italic">⚡</span>
          <span>Idle {lot.idleDays}+ days. Retail disabled. Bulk bids only.</span>
        </div>
        
        <h3 className="font-serif text-2xl text-charcoal mb-2">{lot.crop}</h3>
        
        <div className="flex justify-between items-center mb-4">
          <div className="font-mono text-xl text-amber-shelf font-medium bg-white rounded px-2 py-1 shadow-sm border border-amber-shelf/20">
            {timeString}
          </div>
          <div className="text-right">
            <div className="text-sm text-text-muted line-through">₹{lot.originalPrice}/kg</div>
            <div className="font-serif text-3xl text-amber-shelf leading-none">₹{lot.currentBid.toFixed(2)}</div>
          </div>
        </div>
        
        <div className="flex justify-between items-center bg-white/60 p-2.5 rounded-lg border border-amber-shelf/20 text-xs mb-4">
          <div className="text-charcoal font-medium">Min. bid: {lot.minLot} kg</div>
          <div className="text-amber-shelf font-bold">Est. ₹{(lot.currentBid * lot.minLot).toLocaleString()}+</div>
        </div>
        
        {/* Specs Chips */}
        <div className="flex flex-wrap gap-2 mb-2">
          <span className="bg-white border border-border-light rounded-full px-3 py-1 text-[11px] text-text-muted">Grade {lot.grade}</span>
          <span className="bg-white border border-border-light rounded-full px-3 py-1 text-[11px] text-text-muted">{lot.district}</span>
          <span className="bg-white border border-border-light rounded-full px-3 py-1 text-[11px] text-text-muted">Total {lot.qty} kg</span>
        </div>

      </div>

      {/* Footer */}
      <div className="border-t border-amber-shelf/20 p-4 mt-auto flex flex-col gap-3 bg-white/40 backdrop-blur-sm">
        <div className="flex gap-2">
          <button 
            onClick={() => onBid(lot)}
            className="flex-1 bg-amber-shelf hover:bg-[#b46305] text-white rounded-lg py-3 font-bold transition-all shadow-md active:scale-95 text-sm uppercase tracking-wider"
          >
            Clearance Bid &rarr;
          </button>
          <button 
            onClick={() => onDetails(lot)}
            className="bg-transparent hover:bg-white/60 border border-amber-shelf/30 text-amber-shelf rounded-lg px-4 py-3 transition-colors text-sm font-medium"
          >
            Details
          </button>
        </div>
        <div className="text-[10px] text-text-muted italic text-center">
          Retail purchase disabled. Wholesale/bulk buyers only.
        </div>
      </div>
    </div>
  );
}
