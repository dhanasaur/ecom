import React from 'react';

export default function ModeSwitcher({ activeMode, setActiveMode }) {
  const modes = [
    { 
      id: 'direct', 
      title: 'Direct Sale', 
      icon: '🛒', 
      count: '142 listings',
      description: 'Fixed price retail & wholesale.'
    },
    { 
      id: 'auction', 
      title: 'Live Auctions', 
      icon: '🔨', 
      count: '8 live now',
      description: 'Open competitive bidding.'
    },
    { 
      id: 'clearance', 
      title: 'Clearance Deals', 
      icon: '⚡', 
      count: '6 closing soon',
      description: 'Bulk buys approaching expiry.'
    }
  ];

  return (
    <div className="flex flex-col md:flex-row gap-4 max-w-5xl mx-auto -mt-10 relative z-20 px-6">
      {modes.map((mode) => {
        const isActive = activeMode === mode.id;
        return (
          <button
            key={mode.id}
            onClick={() => setActiveMode(mode.id)}
            className={`flex-1 text-left p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-ellipsis flex flex-col justify-between
              ${isActive 
                ? 'bg-earth border-earth shadow-lg text-cream' 
                : 'bg-white border-border-soft text-charcoal hover:border-earth/40'
              }`}
          >
            <div className="flex justify-between items-start mb-4">
              <span className="text-2xl">{mode.icon}</span>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                isActive ? 'bg-white/15 text-cream' : 'bg-surface border border-border-light text-text-muted'
              }`}>
                {mode.count}
              </span>
            </div>
            <div>
              <h3 className={`font-serif text-xl mb-1 ${isActive ? 'text-wheat-light' : 'text-earth'}`}>
                {mode.title}
              </h3>
              <p className={`text-sm ${isActive ? 'text-cream/70' : 'text-text-muted'}`}>
                {mode.description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
