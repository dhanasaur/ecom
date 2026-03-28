import React, { useState, useEffect } from 'react';

export default function LiveAuctionBanner({ onClick }) {
  const [seconds, setSeconds] = useState(8040); // Hardcoded start
  
  useEffect(() => {
    if (seconds <= 0) return;
    const interval = setInterval(() => setSeconds(s => s - 1), 1000);
    return () => clearInterval(interval);
  }, [seconds]);
  
  const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
  const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  
  return (
    <div className="mx-10 mb-8 mt-4 bg-rust rounded-2xl p-8 flex flex-col lg:flex-row items-center justify-between relative overflow-hidden shadow-xl shadow-rust/20">
      
      {/* Decorative background circle */}
      <div className="absolute -right-20 -top-40 w-96 h-96 bg-rust-light rounded-full opacity-30 pointer-events-none"></div>
      
      <div className="flex flex-col gap-2 relative z-10 w-full lg:w-auto mb-6 lg:mb-0">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-3 h-3 bg-white rounded-full animate-pulse shadow-[0_0_10px_white]"></div>
          <span className="text-white text-xs font-bold uppercase tracking-widest">Live Now</span>
        </div>
        <h2 className="font-serif text-3xl md:text-4xl text-white">Premium Samba Paddy Auction — Lot #IND-AUC-031</h2>
        <p className="text-white/80 text-sm">Organically grown, Grade A. Current highest bid stands at ₹74.50/kg.</p>
      </div>
      
      <div className="flex flex-col lg:flex-row items-center gap-6 relative z-10 bg-black/10 p-4 rounded-2xl border border-white/10 backdrop-blur-sm w-full lg:w-auto">
        <div className="text-center lg:text-left">
          <div className="text-white/60 uppercase text-[10px] tracking-widest mb-1 font-bold">Ends In</div>
          <div className="font-mono text-4xl md:text-5xl text-wheat-light tracking-tight">{h}:{m}:{s}</div>
        </div>
        
        <button 
          onClick={onClick}
          className="bg-white hover:bg-cream-deep text-rust font-bold rounded-xl px-8 py-4 transition-transform hover:-translate-y-0.5 active:scale-95 shadow-lg w-full lg:w-auto"
        >
          Join Auction &rarr;
        </button>
      </div>
    </div>
  );
}
