import React from 'react';

export default function Hero({ setActiveMode }) {
  return (
    <div className="bg-earth w-full min-h-[540px] relative overflow-hidden flex flex-col items-center justify-center pt-24 pb-12 px-6">
      {/* Animated dot grid background */}
      <div className="absolute inset-0 bg-dot-grid opacity-30 animate-pulse-fast pointer-events-none"></div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center animate-fade-in-up">
        <h1 className="font-serif text-5xl md:text-6xl text-cream leading-tight mb-6">
          Farm-fresh. Certified. <em className="text-wheat-light not-italic italic">Yours.</em>
        </h1>
        
        <p className="text-cream/70 text-lg max-w-xl mx-auto mb-10">
          Buy directly from Govt-verified Indian farmers. Every lot quality-certified. No middlemen. Just pure harvest.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
          <button 
            onClick={() => {
              setActiveMode('direct');
              document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-wheat hover:bg-wheat-light text-earth font-semibold px-8 py-3.5 rounded-xl transition-all hover:-translate-y-0.5"
          >
            Browse Marketplace
          </button>
          <button 
            onClick={() => {
              setActiveMode('auction');
              document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="border border-cream/30 hover:border-cream/60 hover:bg-cream/5 text-cream font-medium px-8 py-3.5 rounded-xl transition-all"
          >
            View Live Auctions
          </button>
        </div>
        
        <div className="border-t border-cream/10 mt-16 pt-10 w-full flex flex-wrap justify-center gap-8 sm:gap-16 text-sm text-cream/80">
          <div className="text-center">
            <div className="font-serif text-3xl text-wheat-light mb-1">15,000+</div>
            <div>Verified Farmers</div>
          </div>
          <div className="text-center">
            <div className="font-serif text-3xl text-wheat-light mb-1">250+</div>
            <div>Districts Active</div>
          </div>
          <div className="text-center">
            <div className="font-serif text-3xl text-wheat-light mb-1">100%</div>
            <div>Govt Certified</div>
          </div>
          <div className="text-center">
            <div className="font-serif text-3xl text-wheat-light mb-1">₹0</div>
            <div>Middlemen Fee</div>
          </div>
        </div>
      </div>
    </div>
  );
}
