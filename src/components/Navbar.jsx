import React from 'react';

export default function Navbar({ cartCount, bannerDismissed, setBannerDismissed }) {
  return (
    <div className="fixed top-0 inset-x-0 z-40">
      {!bannerDismissed && (
        <div className="bg-amber-shelf text-white text-sm py-2 px-4 flex justify-between items-center">
          <span className="flex-1 text-center font-medium">
            ⚡ 6 Clearance Auctions closing in under 12 hours — bulk buyers only · <button className="underline hover:text-charcoal transition-colors ml-1">View All &rarr;</button>
          </span>
          <button 
            onClick={() => setBannerDismissed(true)}
            className="text-white/80 hover:text-white px-2"
          >
            &#10005;
          </button>
        </div>
      )}
      <nav className="bg-cream/90 backdrop-blur border-b border-border-light px-8 py-4 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="font-serif text-2xl text-earth leading-none">FARMCARE</span>
          <span className="text-[10px] tracking-widest uppercase text-text-muted mt-1 leading-none">Digital Agricultural Market</span>
        </div>
        
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-text-muted">
          <button className="text-earth hover:text-earth-light transition-colors">Marketplace</button>
          <button className="hover:text-earth transition-colors">Live Auctions</button>
          <button className="hover:text-earth transition-colors text-amber-shelf">Clearance Deals</button>
          <button className="hover:text-earth transition-colors">By Crop</button>
          <button className="hover:text-earth transition-colors">Wholesale</button>
          <button className="hover:text-earth transition-colors">Track Orders</button>
        </div>
        
        <div className="flex items-center gap-6">
          <button className="text-text-muted hover:text-earth transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </button>
          <button className="text-text-muted hover:text-earth transition-colors relative">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
            <span className="absolute -top-2 -right-2 bg-earth text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </button>
          <button className="text-text-muted hover:text-earth transition-colors relative">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-rust text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button className="border border-border-soft hover:border-earth text-sm font-medium px-4 py-1.5 rounded-lg transition-colors">
            Sign In
          </button>
        </div>
      </nav>
    </div>
  );
}
