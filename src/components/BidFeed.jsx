import React, { useState, useEffect } from 'react';

const initialBids = [
  { id: 1, user: 'Buyer-98X', bid: 74.50, qty: 250, time: 'Just now' },
  { id: 2, user: 'Buyer-41B', bid: 74.00, qty: 500, time: '2 mins ago' },
  { id: 3, user: 'Buyer-77H', bid: 72.80, qty: 300, time: '14 mins ago' },
  { id: 4, user: 'Buyer-12Z', bid: 71.50, qty: 200, time: '1 hour ago' },
  { id: 5, user: 'Buyer-98X', bid: 70.00, qty: 250, time: '2 hours ago' },
];

export default function BidFeed({ currentBid }) {
  const [bids, setBids] = useState(initialBids);

  useEffect(() => {
    const interval = setInterval(() => {
      setBids(prev => {
        const newBid = {
          id: Date.now(),
          user: `Buyer-${Math.floor(Math.random() * 90 + 10)}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`,
          bid: prev[0].bid + 0.50,
          qty: Math.floor(Math.random() * 8 + 2) * 50,
          time: 'Just now'
        };
        // update older times conceptually
        const updated = prev.map(b => b.time === 'Just now' ? { ...b, time: '1 min ago' } : b);
        return [newBid, ...updated].slice(0, 8); // keep last 8
      });
    }, 8000); // 8s simulating live bids
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-48 overflow-hidden relative border border-border-light rounded-2xl bg-surface">
      <div className="p-3 space-y-2 h-full overflow-y-auto scrollbar-hide">
        {bids.map((b, i) => (
          <div 
            key={b.id} 
            className={`flex justify-between items-center text-sm p-3 transition-all duration-500
              ${i === 0 ? 'bg-wheat/20 rounded-lg border border-wheat-light shadow-sm' : 'border-b border-border-light/50 last:border-0'}
            `}
          >
            <div className="flex gap-4">
              <span className="font-mono text-text-muted">{b.user}</span>
              <span className="text-earth font-bold">₹{b.bid.toFixed(2)}</span>
            </div>
            <div className="flex gap-4 text-xs text-text-muted text-right">
              <span>{b.qty} kg</span>
              <span className="w-16">{b.time}</span>
            </div>
          </div>
        ))}
      </div>
      {/* Fade out bottom overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-surface to-transparent pointer-events-none"></div>
    </div>
  );
}
