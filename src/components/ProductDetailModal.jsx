import React, { useState } from 'react';

export default function ProductDetailModal({ lot, onClose, onAddToCart, onGoToBid }) {
  const [qty, setQty] = useState(lot.minLot || 100);
  
  const isDirect = lot.type === 'direct';
  const isClearance = lot.type === 'clearance';
  
  const widthPercentage = Math.max(0, Math.min(100, (lot.shelfLifeDays / lot.totalShelfLife) * 100));

  return (
    <div className="fixed inset-0 z-50 bg-charcoal/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="absolute inset-0" onClick={onClose}></div>
      
      <div className="bg-white rounded-3xl w-[640px] max-w-[95vw] max-h-[90vh] overflow-y-auto relative z-10 shadow-2xl pb-6">
        
        {/* Header Image Area */}
        <div className={`h-56 relative flex justify-center items-center text-8xl shadow-inner overflow-hidden ${isClearance ? 'bg-amber-100' : 'bg-cream-deep'}`}>
           <button onClick={onClose} className="absolute top-4 right-4 z-20 w-8 h-8 bg-white/50 backdrop-blur rounded-full flex items-center justify-center text-charcoal hover:bg-white transiton">✕</button>
           {lot.image ? (
             <img src={lot.image} alt={lot.crop} className="absolute inset-0 w-full h-full object-cover" />
           ) : (
             lot.emoji
           )}
           <div className="absolute bottom-4 left-4 z-10 flex gap-2">
             <span className={`${isClearance ? 'bg-amber-shelf text-white' : 'bg-green-fresh text-white'} text-[10px] uppercase font-bold px-3 py-1 rounded-full shadow-sm`}>
               Grade {lot.grade}
             </span>
             {lot.certified && <span className="bg-earth text-cream text-[10px] uppercase font-bold px-3 py-1 rounded-full shadow-sm">✓ Govt Verified</span>}
           </div>
        </div>

        <div className="p-8 pb-0">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-1">{lot.crop}</h2>
              <div className="text-text-muted text-sm flex items-center gap-1.5 border border-border-soft bg-surface px-2 py-0.5 rounded-md inline-block">
                 Farmer: <span className="font-semibold text-charcoal">{lot.farmer}</span>
              </div>
            </div>
            <div className="text-right shrink-0">
               {isDirect ? (
                 <>
                   <div className="font-serif text-3xl text-earth">₹{lot.price}</div>
                   <div className="text-xs text-text-muted ml-1">/ kg</div>
                   <div className="text-xs text-charcoal bg-surface font-medium border border-border-light px-2 py-1 mt-2 rounded">Available: {lot.qty} kg</div>
                 </>
               ) : (
                 <>
                   <div className="text-[10px] text-text-muted uppercase tracking-widest font-semibold">{isClearance ? 'Current Bid' : 'Highest Bid'}</div>
                   <div className={`font-serif text-3xl ${isClearance ? 'text-amber-shelf' : 'text-earth'}`}>₹{lot.currentBid.toFixed(2)}</div>
                   <div className="text-xs text-text-muted ml-1">/ kg</div>
                 </>
               )}
            </div>
          </div>

          <div className="bg-surface border border-border-light rounded-2xl p-5 mb-6 shadow-sm">
            <h3 className="text-[10px] uppercase tracking-widest text-text-muted font-bold mb-4">Shelf Life Timeline</h3>
            
            <div className="relative h-2 bg-border-light rounded-full mb-3 flex items-center shadow-inner">
               <div 
                 className={`absolute left-0 top-0 bottom-0 rounded-full transition-all duration-1000 ${
                    lot.shelfLifeDays <= 2 ? 'bg-red-critical' : lot.shelfLifeDays <= 5 ? 'bg-amber-shelf' : 'bg-green-fresh'
                 }`} 
                 style={{ width: `${widthPercentage}%` }}
               ></div>
               <div className="w-4 h-4 rounded-full bg-white border-2 border-charcoal shadow-sm z-10" style={{ marginLeft: `calc(${widthPercentage}% - 8px)` }}></div>
            </div>
            
            <div className="flex justify-between text-[10px] uppercase tracking-wider text-text-muted font-bold">
              <span>Harvested {lot.harvestDate}</span>
              <span className={lot.shelfLifeDays <= 2 ? 'text-red-critical' : 'text-text-muted'}>{lot.shelfLifeDays} days left</span>
              <span>Expires {lot.totalShelfLife} days</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white border border-border-light rounded-xl p-4 shadow-sm flex flex-col items-center text-center">
              <span className="text-[10px] text-text-muted uppercase tracking-wider mb-2">Moisture Content</span>
              <span className="font-mono text-2xl text-charcoal">{lot.moisture}%</span>
            </div>
            <div className="bg-white border border-border-light rounded-xl p-4 shadow-sm flex flex-col items-center text-center">
              <span className="text-[10px] text-text-muted uppercase tracking-wider mb-2">Location</span>
              <span className="font-medium text-lg text-charcoal">{lot.district}</span>
            </div>
          </div>

          {lot.certified && (
            <div className="bg-green-fresh/5 border border-green-fresh/20 rounded-xl p-4 mb-8 flex gap-4 shadow-sm">
               <div className="w-16 h-16 bg-white border border-border-light rounded flex items-center justify-center shrink-0">
                 {/* Dummy QR */}
                 <div className="w-10 h-10 border border-black p-1 flex flex-wrap gap-0.5"><div className="w-4 h-4 bg-black"></div><div className="w-3 h-4 bg-black"></div><div className="w-4 h-3 bg-black"></div><div className="w-3 h-3 bg-black"></div></div>
               </div>
               <div>
                 <div className="text-xs text-text-muted">Govt Quality Certificate</div>
                 <div className="font-mono text-charcoal text-sm mt-0.5">{lot.certId}</div>
                 <button className="text-[10px] text-earth uppercase font-bold hover:underline mt-2 inline-flex items-center gap-1">
                   Download PDF Document <span>&darr;</span>
                 </button>
               </div>
            </div>
          )}

          {isDirect ? (
            <div className="bg-surface p-4 rounded-xl border border-border-light shadow-sm">
              <div className="flex gap-4 items-end relative">
                 <div className="w-1/3">
                    <label className="text-[10px] text-text-muted uppercase tracking-wider font-bold mb-2 block">Quantity (kg)</label>
                    <div className="flex items-center border border-border-soft rounded-lg overflow-hidden bg-white">
                      <button className="px-3 py-2 text-text-muted bg-surface hover:bg-border-light transition-colors" onClick={() => setQty(Math.max(1, qty-5))}>-</button>
                      <input type="number" className="w-full text-center py-2 focus:outline-none" value={qty} onChange={e => setQty(Number(e.target.value))} />
                      <button className="px-3 py-2 text-text-muted bg-surface hover:bg-border-light transition-colors" onClick={() => setQty(Math.min(lot.qty, qty+5))}>+</button>
                    </div>
                 </div>
                 <div className="flex-1 text-right mb-1">
                    <span className="text-xs text-text-muted mr-3">Subtotal:</span>
                    <span className="font-mono text-2xl text-charcoal font-bold">₹{((qty || 0) * lot.price).toLocaleString()}</span>
                 </div>
              </div>
              
              <div className="flex gap-3 mt-4">
                 <button className="flex-[2] bg-earth text-white font-bold py-3.5 rounded-lg hover:bg-earth-light shadow-md transition-all active:scale-95 uppercase tracking-wider text-sm" onClick={() => { onAddToCart(lot); onClose(); }}>Add to Cart</button>
                 <button className="flex-1 bg-white border-2 border-earth text-earth font-bold py-3.5 rounded-lg hover:bg-surface shadow-sm transition-colors text-sm uppercase tracking-wider">Wholesale Quote</button>
              </div>
            </div>
          ) : (
            <div className={`p-5 rounded-xl border ${isClearance ? 'bg-amber-50 border-amber-shelf/30' : 'bg-surface border-border-light'} shadow-sm text-center`}>
              {isClearance && <div className="text-[10px] text-amber-shelf italic uppercase font-bold mb-3">⚡ Retail purchase disabled. Bulk buyers only.</div>}
              <button 
                className={`w-full text-white font-bold py-3.5 rounded-lg shadow-md transition-all active:scale-95 uppercase tracking-wider text-sm
                  ${isClearance ? 'bg-amber-shelf hover:bg-[#b46305]' : 'bg-rust hover:bg-rust-light'}
                `}
                onClick={() => onGoToBid(lot)}
              >
                Go to {isClearance ? 'Clearance ' : ''}Bid Arena &rarr;
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
