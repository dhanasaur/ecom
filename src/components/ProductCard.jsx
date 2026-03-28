import React from 'react';
import ShelfLifeBar from './ShelfLifeBar';

export default function ProductCard({ lot, onAddToCart, onDetails, isWishlisted, toggleWishlist }) {
  return (
    <div className="rounded-2xl border border-border-light bg-white overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col h-full relative group">
      
      {/* Image Area */}
      <div className="h-48 bg-cream-deep relative flex items-center justify-center text-6xl select-none overflow-hidden">
        {lot.image ? (
          <img src={lot.image} alt={lot.crop} className="w-full h-full object-cover" />
        ) : (
          lot.emoji
        )}
        
        {/* Badges top-left */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          <span className="bg-green-fresh text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
            Grade {lot.grade}
          </span>
          {lot.certified && (
            <span className="bg-earth text-cream text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1">
              ✓ Govt Verified
            </span>
          )}
        </div>
        
        {/* Wishlist Top Right */}
        <button 
          onClick={(e) => { e.stopPropagation(); toggleWishlist(lot.id); }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/50 backdrop-blur border border-white flex items-center justify-center text-earth hover:bg-white transition-colors shadow-sm"
        >
          {isWishlisted ? '♥' : '♡'}
        </button>
      </div>

      <ShelfLifeBar daysLeft={lot.shelfLifeDays} totalShelfLife={lot.totalShelfLife} />

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-serif text-xl text-charcoal mb-2">{lot.crop}</h3>
        
        {/* Farmer Row */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-5 h-5 rounded-full bg-green-fresh text-white flex items-center justify-center text-[9px] font-bold">
            {lot.farmer.split(' ').map(n=>n[0]).join('').substring(0,2)}
          </div>
          <p className="text-xs text-text-muted">by <span className="text-charcoal">{lot.farmer}</span>, {lot.district}</p>
        </div>
        
        {/* Price & Qty Row */}
        <div className="flex justify-between items-end mb-4">
          <div>
            <span className="font-serif text-3xl text-earth leading-none">₹{lot.price}</span>
            <span className="text-text-muted text-sm ml-1">/kg</span>
          </div>
          <div className="text-right text-sm font-medium text-charcoal">
            {lot.qty} kg <span className="text-text-muted font-normal block text-xs">available</span>
          </div>
        </div>
        
        {/* Specs Chips */}
        <div className="flex flex-wrap gap-2 mb-5">
          <span className="bg-surface border border-border-light rounded-full px-3 py-1 text-[11px] text-text-muted">Moisture {lot.moisture}%</span>
          <span className="bg-surface border border-border-light rounded-full px-3 py-1 text-[11px] text-text-muted">{lot.district}</span>
          <span className="bg-surface border border-border-light rounded-full px-3 py-1 text-[11px] text-text-muted">Harv. {lot.harvestDate}</span>
        </div>

        {/* Govt Cert */}
        {lot.certified && (
          <div className="bg-green-fresh/10 border border-green-fresh/25 rounded-md p-2.5 text-xs text-green-fresh flex items-center gap-2 mt-auto">
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span className="truncate">Govt Quality Cert · Scan to verify</span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-border-light p-4 flex gap-2 bg-surface mt-auto">
        <button 
          onClick={() => onAddToCart(lot)}
          className="flex-1 bg-earth hover:bg-earth-light text-cream rounded-lg py-2.5 font-semibold transition-colors shadow-sm text-sm"
        >
          Add to Cart
        </button>
        <button 
          onClick={() => onDetails(lot)}
          className="bg-white border border-border-soft hover:border-earth hover:text-earth text-text-muted rounded-lg px-4 py-2.5 transition-colors text-sm font-medium"
        >
          Details
        </button>
      </div>
    </div>
  );
}
