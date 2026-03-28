import React from 'react';

export default function Sidebar({ filters, setFilters, activeMode }) {
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearAll = () => {
    setFilters({
      search: '',
      priceMax: 200,
      grade: [],
      saleType: [],
      district: [],
      moistureMax: 100,
      shelfLife: 'Any',
      minLot: ''
    });
  };

  return (
    <aside className="w-64 bg-white border-r border-border-light p-6 h-[calc(100vh-80px)] sticky top-20 overflow-y-auto scrollbar-hide shrink-0">
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-serif text-earth text-lg">Filters</h2>
        <button onClick={clearAll} className="text-sm text-green-fresh hover:underline">Clear All</button>
      </div>

      {/* Search */}
      <div className="mb-6 relative">
        <input 
          type="text" 
          placeholder="Search crop or farmer..."
          className="w-full bg-surface border border-border-soft rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-earth focus:ring-1 focus:ring-earth"
          value={filters.search || ''}
          onChange={(e) => handleFilterChange('search', e.target.value)}
        />
        <svg className="w-4 h-4 absolute left-3 top-2.5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
      </div>

      {/* Crop Grade */}
      <div className="mb-6">
        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">Crop Grade</label>
        <div className="flex gap-2">
          {['A', 'B', 'C'].map(g => (
            <button 
              key={g}
              onClick={() => {
                const newGrades = filters.grade?.includes(g) ? filters.grade.filter(x => x !== g) : [...(filters.grade || []), g];
                handleFilterChange('grade', newGrades);
              }}
              className={`w-10 h-10 rounded-full border flex items-center justify-center font-medium text-sm transition-colors ${
                filters.grade?.includes(g) ? 'bg-earth border-earth text-cream' : 'bg-white border-border-light text-charcoal hover:border-earth'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Sale Type */}
      <div className="mb-6">
        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">Sale Type</label>
        <div className="space-y-2">
          {['Direct Sale', 'Live Auction', 'Clearance'].map(t => (
            <label key={t} className="flex items-center gap-2 text-sm text-charcoal cursor-pointer">
              <input 
                type="checkbox" 
                className="rounded border-border-soft text-earth focus:ring-earth w-4 h-4 cursor-pointer accent-earth"
                checked={filters.saleType?.includes(t) || false}
                onChange={(e) => {
                  const newTypes = e.target.checked ? [...(filters.saleType || []), t] : (filters.saleType || []).filter(x => x !== t);
                  handleFilterChange('saleType', newTypes);
                }}
              />
              {t}
            </label>
          ))}
        </div>
      </div>

      {/* Shelf Life (Clearance Mode only) */}
      {activeMode === 'clearance' && (
        <div className="mb-6">
          <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">Shelf Life Remaining</label>
          <div className="flex flex-wrap gap-2">
            {['Any', '<3d', '<5d', '<7d'].map(d => (
              <button 
                key={d}
                onClick={() => handleFilterChange('shelfLife', d)}
                className={`px-3 py-1 rounded-full border text-xs font-medium ${
                  (filters.shelfLife || 'Any') === d ? 'bg-amber-shelf border-amber-shelf text-white' : 'bg-surface border-border-light text-text-muted'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Min Lot Size (Clearance Mode only) */}
      {activeMode === 'clearance' && (
        <div className="mb-6">
          <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">Min Lot Size (kg)</label>
          <input 
            type="number" 
            placeholder="e.g. 100"
            className="w-full bg-surface border border-border-soft rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-shelf focus:ring-1 focus:ring-amber-shelf"
            value={filters.minLot || ''}
            onChange={(e) => handleFilterChange('minLot', e.target.value)}
          />
        </div>
      )}

      {/* Price Range */}
      <div className="mb-6">
        <div className="flex justify-between items-end mb-3">
          <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Max Price</label>
          <span className="text-sm font-medium text-earth">₹{filters.priceMax || 200}/kg</span>
        </div>
        <input 
          type="range" 
          min="10" max="300" step="5"
          value={filters.priceMax || 200}
          onChange={(e) => handleFilterChange('priceMax', Number(e.target.value))}
          className="w-full accent-earth"
        />
      </div>

      {/* Moisture Content */}
      <div className="mb-6">
        <div className="flex justify-between items-end mb-3">
          <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Max Moisture</label>
          <span className="text-sm font-medium text-earth">{filters.moistureMax || 100}%</span>
        </div>
        <input 
          type="range" 
          min="0" max="100" step="1"
          value={filters.moistureMax || 100}
          onChange={(e) => handleFilterChange('moistureMax', Number(e.target.value))}
          className="w-full accent-earth"
        />
      </div>

      {/* District */}
      <div className="mb-6">
        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">District</label>
        <div className="space-y-2 max-h-40 overflow-y-auto scrollbar-hide pr-2">
          {['Thanjavur', 'Villupuram', 'Madurai', 'Coimbatore', 'Krishnagiri', 'Erode', 'Tirunelveli'].map(d => (
             <label key={d} className="flex justify-between items-center text-sm text-charcoal cursor-pointer group">
               <div className="flex items-center gap-2">
                 <input 
                    type="checkbox" 
                    className="rounded border-border-soft text-earth focus:ring-earth w-4 h-4 cursor-pointer accent-earth group-hover:border-earth"
                    checked={filters.district?.includes(d) || false}
                    onChange={(e) => {
                      const ds = e.target.checked ? [...(filters.district || []), d] : (filters.district || []).filter(x => x !== d);
                      handleFilterChange('district', ds);
                    }}
                 />
                 {d}
               </div>
               <span className="bg-surface border border-border-light text-text-muted text-[10px] px-1.5 py-0.5 rounded-full">
                 {Math.floor(Math.random() * 20) + 1}
               </span>
             </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
