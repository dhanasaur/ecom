import React, { useState, useEffect } from 'react';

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
  return { timeString: `${h}:${m}:${s}`, isCritical: seconds < 3600 };
}

export default function AuctionCard({ lot, onBid, onDetails }) {
  const { timeString, isCritical } = useCountdown(lot.endsInSeconds);
  
  return (
    <div className="rounded-2xl bg-earth overflow-hidden hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 flex flex-col h-full relative group shadow-lg shadow-black/20">
      
      {/* Image Area */}
      <div className="h-48 bg-earth-light relative flex items-center justify-center text-6xl select-none overflow-hidden">
        {lot.image ? (
          <img src={lot.image} alt={lot.crop} className="w-full h-full object-cover" />
        ) : (
          lot.emoji
        )}
        
        {/* Badges top-left */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          <span className="bg-rust text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
            Live Auction
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1">
        
        {/* Timer Row */}
        <div className="flex justify-between items-end mb-4 border-b border-white/10 pb-3">
          <div>
            <div className="text-xs text-cream/60 uppercase tracking-widest mb-1">Closes In</div>
            <div className={`font-mono text-2xl text-wheat-light ${isCritical ? 'animate-pulse text-rust-light' : ''}`}>
              {timeString}
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-cream/50 uppercase tracking-widest mb-1">Current Bid</div>
            <div className="font-serif text-3xl text-cream leading-none">₹{lot.currentBid.toFixed(2)}</div>
            <div className="text-[10px] text-cream/40 mt-1">/kg</div>
          </div>
        </div>
        
        <h3 className="font-serif text-xl text-wheat-light mb-1">{lot.crop}</h3>
        
        {/* Farmer Row */}
        <div className="flex justify-between items-center mb-4">
          <p className="text-xs text-cream/60">by <span className="text-cream">{lot.farmer}</span>, {lot.district}</p>
          <span className="text-xs text-cream/70 bg-white/10 px-2 py-0.5 rounded uppercase tracking-wider">{lot.bidders} Bidders</span>
        </div>
        
        <div className="flex justify-between items-center mb-4 text-xs">
          <div className="text-cream/50">Reserve: <span className="text-cream/80 font-medium">₹{lot.reservePrice}/kg</span></div>
          <div className="text-cream/60 bg-rust/20 text-rust-light px-2 py-0.5 rounded">Min. bid: {lot.minLot} kg</div>
        </div>
        
        {/* Specs Chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="bg-white/5 border border-white/10 rounded-full px-3 py-1 text-[11px] text-cream/70">Grade {lot.grade}</span>
          <span className="bg-white/5 border border-white/10 rounded-full px-3 py-1 text-[11px] text-cream/70">{lot.qty} kg</span>
          <span className="bg-white/5 border border-white/10 rounded-full px-3 py-1 text-[11px] text-cream/70">Harv. {lot.harvestDate}</span>
        </div>
        
        {/* Govt Cert */}
        {lot.certified && (
          <div className="bg-white/5 border border-white/10 rounded-md p-2 text-[10px] uppercase text-cream/50 flex items-center gap-1.5 mt-auto tracking-wider">
            ✓ Govt Quality Certified
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 p-4 flex gap-2 mt-auto">
        <button 
          onClick={() => onBid(lot)}
          className="flex-1 bg-rust hover:bg-rust-light text-white rounded-lg py-3 font-bold transition-all shadow-md active:scale-95 text-sm uppercase tracking-wider"
        >
          Place Bid &rarr;
        </button>
        <button 
          onClick={() => onDetails(lot)}
          className="bg-white/5 hover:bg-white/10 border border-white/10 text-cream/80 hover:text-white rounded-lg px-4 py-3 transition-colors text-sm font-medium"
        >
          Details
        </button>
      </div>
    </div>
  );
}
