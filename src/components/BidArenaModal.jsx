import React, { useState } from 'react';
import ShelfLifeBar from './ShelfLifeBar';
import BidFeed from './BidFeed';

export default function BidArenaModal({ lot, onClose }) {
  const [yourBid, setYourBid] = useState(lot.currentBid + Math.ceil(lot.currentBid * 0.05)); // Just suggest +5%
  const [yourQty, setYourQty] = useState(lot.minLot);
  const [autoBid, setAutoBid] = useState(false);
  const [maxBid, setMaxBid] = useState('');
  const [activeTab, setActiveTab] = useState('live'); // 'live' or 'history'

  const isClearance = lot.type === 'clearance';

  const handleSuggest = (amt) => {
    setYourBid(prev => prev + amt);
  };

  return (
    <div className="fixed inset-0 z-50 bg-charcoal/60 backdrop-blur-sm flex items-center justify-center p-4">
      {/* Click outside to close (simulated with a background layer overlay) */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Modal Container */}
      <div className="bg-white rounded-3xl w-[850px] max-w-[95vw] max-h-[90vh] overflow-y-auto grid md:grid-cols-[1fr_1fr] gap-0 relative z-10 shadow-2xl animate-fade-in-up">
        
        {/* Close Button Mobile */}
        <button onClick={onClose} className="md:hidden absolute top-4 right-4 z-20 w-8 h-8 bg-surface rounded-full flex items-center justify-center">✕</button>

        {/* LEFT COLUMN */}
        <div className="p-8 bg-surface md:bg-white border-b md:border-b-0 md:border-r border-border-light relative">
          
          <h2 className="font-serif text-3xl text-charcoal mb-2 leading-tight">
            {lot.id} - {lot.crop}
          </h2>
          <div className="flex items-center gap-2 mb-6">
            {lot.certified && (
              <span className="bg-earth text-cream text-[10px] font-bold px-2 py-0.5 rounded shadow-sm text-center">
                ✓ GOVT VERIFIED FARMER
              </span>
            )}
            <span className="text-xs text-text-muted">by {lot.farmer}</span>
          </div>

          <div className="h-48 bg-cream-deep rounded-2xl mb-6 flex items-center justify-center text-8xl shadow-inner border border-border-light relative overflow-hidden">
            {lot.image ? (
              <img src={lot.image} alt={lot.crop} className="w-full h-full object-cover" />
            ) : (
              lot.emoji
            )}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/5 to-transparent pointer-events-none"></div>
          </div>

          <ShelfLifeBar daysLeft={lot.shelfLifeDays} totalShelfLife={lot.totalShelfLife} className="h-2 mb-4 rounded-full shadow-inner" />

          {isClearance && (
             <div className="bg-amber-shelf/15 border border-amber-shelf/30 rounded-xl p-4 mb-5 flex items-start gap-3 shadow-sm">
                <span className="text-lg">⚡</span>
                <div>
                  <div className="text-amber-shelf font-semibold text-sm">CLEARANCE — BULK ONLY</div>
                  <div className="text-xs text-amber-shelf/80 mt-1">Retail bidding disabled. Min {lot.minLot}kg pickup required.</div>
                </div>
             </div>
          )}

          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-white border border-border-light rounded-xl p-4 shadow-sm">
              <div className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Grade</div>
              <div className="font-medium text-lg text-earth">{lot.grade}</div>
            </div>
            <div className="bg-white border border-border-light rounded-xl p-4 shadow-sm">
              <div className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Moisture</div>
              <div className="font-medium text-lg text-charcoal">{lot.moisture}%</div>
            </div>
            <div className="bg-white border border-border-light rounded-xl p-4 shadow-sm">
              <div className="text-[10px] text-text-muted uppercase tracking-wider mb-1">District</div>
              <div className="font-medium text-sm text-charcoal">{lot.district}</div>
            </div>
            <div className="bg-white border border-border-light rounded-xl p-4 shadow-sm">
              <div className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Harvest</div>
              <div className="font-medium text-sm text-charcoal">{lot.harvestDate}</div>
            </div>
          </div>

          <div className="bg-surface rounded-xl p-4 border border-border-light flex gap-4 items-center">
             <div className="w-16 h-16 bg-cream-deep border border-border-soft rounded flex items-center justify-center">
               <svg className="w-8 h-8 text-border-soft" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
             </div>
             <div>
                <div className="text-xs text-text-muted">Verified by Govt</div>
                <div className="text-sm font-mono mt-0.5">{lot.certId}</div>
                <button className="text-[11px] text-earth font-medium mt-1 uppercase hover:underline">Download PDF</button>
             </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="p-8 flex flex-col relative">
          <button onClick={onClose} className="hidden md:flex absolute top-6 right-6 z-20 w-8 h-8 text-border-soft hover:text-earth rounded-full items-center justify-center transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>

          <div className="mb-6">
            <div className="text-xs uppercase tracking-widest text-text-muted mb-2 font-semibold">Current Bid</div>
            <div className="flex items-end gap-3">
              <div className="font-mono text-5xl text-earth font-bold tracking-tighter">₹ {lot.currentBid.toFixed(2)}</div>
              <div className="text-text-muted text-lg mb-1">/ kg</div>
            </div>
            
            {isClearance ? (
              <div className="text-amber-shelf text-sm mt-3 font-medium bg-amber-50 inline-block px-3 py-1 rounded-md">No reserve floor — open bidding</div>
            ) : (
              <div className="text-sm text-text-muted mt-3">
                {lot.bidders} bidders · {lot.currentBid >= lot.reservePrice ? <span className="text-green-fresh">Reserve ₹{lot.reservePrice} met ✓</span> : <span>Reserve ₹{lot.reservePrice}</span>}
              </div>
            )}
          </div>

          <div className="flex gap-4 mb-4 border-border-light border-b">
            <button 
              className={`pb-2 text-sm font-medium transition-colors ${activeTab === 'live' ? 'border-b-2 border-earth text-earth' : 'text-text-muted hover:text-charcoal'}`}
              onClick={() => setActiveTab('live')}
            >
              Live Feed
            </button>
            <button 
              className={`pb-2 text-sm font-medium transition-colors ${activeTab === 'history' ? 'border-b-2 border-earth text-earth' : 'text-text-muted hover:text-charcoal'}`}
              onClick={() => setActiveTab('history')}
            >
              Bid History
            </button>
          </div>

          {activeTab === 'live' ? (
            <BidFeed currentBid={lot.currentBid} />
          ) : (
            <div className="h-48 flex items-center justify-center text-sm text-text-muted border border-border-light rounded-2xl bg-surface">
              Log view restricted in MVP
            </div>
          )}

          <div className="mt-8">
            <div className="flex justify-between items-end mb-2">
              <label className="text-xs font-semibold text-text-muted uppercase tracking-wider">Your Bid (₹/kg)</label>
              <div className="flex gap-2">
                <button onClick={() => handleSuggest(1)} className="px-2 py-0.5 bg-surface border border-border-light text-[10px] rounded hover:border-earth">+₹1</button>
                <button onClick={() => handleSuggest(2)} className="px-2 py-0.5 bg-surface border border-border-light text-[10px] rounded hover:border-earth">+₹2</button>
                <button onClick={() => handleSuggest(5)} className="px-2 py-0.5 bg-surface border border-border-light text-[10px] rounded hover:border-earth">+₹5</button>
              </div>
            </div>
            
            <input 
              type="number"
              value={yourBid}
              onChange={(e) => setYourBid(Number(e.target.value))}
              className="w-full font-mono border-2 border-border-light focus:border-earth rounded-xl p-4 text-3xl text-center bg-white shadow-inner mb-4 focus:outline-none transition-colors"
            />
            
            <div className="flex gap-4 mb-4 relative group">
              <div className="flex-1">
                <label className="text-xs text-text-muted uppercase mb-1 block">Qty (kg)</label>
                <input 
                  type="number" 
                  value={yourQty}
                  onChange={(e) => setYourQty(Number(e.target.value))}
                  min={lot.minLot}
                  className={`w-full border border-border-light focus:border-earth rounded-lg p-2.5 text-center focus:outline-none ${isClearance ? 'bg-amber-50 text-amber-900 border-amber-shelf/30' : 'bg-surface'}`}
                />
              </div>
              <div className="flex-[2] flex flex-col justify-end pb-3 text-right">
                <span className="text-xs text-text-muted">Your total: <span className="text-charcoal font-bold text-sm ml-1">₹ {(yourBid * yourQty).toLocaleString()}</span></span>
              </div>
            </div>

            <div className="flex items-center justify-between bg-surface border border-border-light rounded-xl p-4 mb-4">
               <div>
                  <div className="text-sm font-medium">Set max bid (AutoBid)</div>
                  {autoBid && <div className="text-xs text-text-muted mt-1 w-44">Platform rebids automatically up to your limit.</div>}
               </div>
               <div className="flex items-center gap-3">
                 {autoBid && (
                    <input 
                      type="number" 
                      placeholder="e.g. 85"
                      value={maxBid}
                      onChange={e => setMaxBid(e.target.value)}
                      className="w-20 border border-border-soft p-1.5 rounded text-sm text-center"
                    />
                 )}
                 <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={autoBid} onChange={(e) => setAutoBid(e.target.checked)} />
                    <div className="w-11 h-6 bg-border-light peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-border-soft after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-earth"></div>
                 </label>
               </div>
            </div>

            <button className={`w-full text-white font-bold rounded-xl py-4 text-lg shadow-lg hover:-translate-y-0.5 transition-all
               ${isClearance ? 'bg-amber-shelf hover:bg-[#b46305] shadow-amber-shelf/20' : 'bg-rust hover:bg-rust-light shadow-rust/20'}
            `}>
              Place Bid &rarr;
            </button>
            <div className="text-center mt-3 text-[10px] text-text-muted">Bids are legally binding per Terms of Service.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
