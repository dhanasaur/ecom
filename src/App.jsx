import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ModeSwitcher from './components/ModeSwitcher';
import Sidebar from './components/Sidebar';
import ProductCard from './components/ProductCard';
import AuctionCard from './components/AuctionCard';
import ClearanceCard from './components/ClearanceCard';
import LiveAuctionBanner from './components/LiveAuctionBanner';
import BidArenaModal from './components/BidArenaModal';
import ProductDetailModal from './components/ProductDetailModal';
import Footer from './components/Footer';
import { listings } from './data/listings';

export default function App() {
  const [activeMode, setActiveMode] = useState('direct');
  const [activeCrop, setActiveCrop] = useState('All');
  
  const [filters, setFilters] = useState({
    search: '',
    priceMax: 300,
    grade: [],
    saleType: [],
    district: [],
    moistureMax: 100,
    shelfLife: 'Any',
    minLot: ''
  });
  
  const [sortBy, setSortBy] = useState('Newest');
  const [viewMode, setViewMode] = useState('grid');
  
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  
  const [bidModalLot, setBidModalLot] = useState(null);
  const [detailModalLot, setDetailModalLot] = useState(null);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  // Filtering Logic
  const filteredListings = useMemo(() => {
    return listings.filter(lot => {
      // 1. Mode check
      if (activeMode === 'direct' && lot.type !== 'direct') return false;
      if (activeMode === 'auction' && lot.type !== 'auction') return false;
      if (activeMode === 'clearance' && lot.type !== 'clearance') return false;
      
      // 2. Crop Tab
      if (activeCrop !== 'All' && lot.category !== activeCrop) return false;
      
      // 3. Search
      if (filters.search) {
        const term = filters.search.toLowerCase();
        if (!lot.crop.toLowerCase().includes(term) && !lot.farmer.toLowerCase().includes(term)) return false;
      }
      
      // 4. Price Max (use currentBid for auctions/clearance, price for direct)
      const lotPrice = lot.price || lot.currentBid || 0;
      if (lotPrice > filters.priceMax) return false;
      
      // 5. Grade
      if (filters.grade.length > 0 && !filters.grade.includes(lot.grade)) return false;
      
      // 6. District
      if (filters.district.length > 0 && !filters.district.includes(lot.district)) return false;
      
      // 7. Moisture Check
      if (lot.moisture > filters.moistureMax) return false;
      
      // 8. Clearance specific filters
      if (activeMode === 'clearance') {
        if (filters.shelfLife !== 'Any') {
           const maxDays = parseInt(filters.shelfLife.replace('<','').replace('d',''));
           if (lot.shelfLifeDays >= maxDays) return false;
        }
        if (filters.minLot) {
           if (lot.minLot > Number(filters.minLot)) return false;
        }
      }
      
      return true;
    }).sort((a, b) => {
      if (sortBy === 'Price: Low-High') {
         const pA = a.price || a.currentBid;
         const pB = b.price || b.currentBid;
         return pA - pB;
      }
      if (sortBy === 'Grade: A First') return a.grade.localeCompare(b.grade);
      if (sortBy === 'Closing Soon') {
         if (a.endsInSeconds && b.endsInSeconds) return a.endsInSeconds - b.endsInSeconds;
      }
      return 0; // default Newest
    });
  }, [activeMode, activeCrop, filters, sortBy]);

  const handleAddToCart = (lot) => {
    setCartItems(prev => [...prev, lot]);
  };

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  return (
    <div className="min-h-screen flex flex-col pt-16 font-sans bg-cream relative">
      <Navbar cartCount={cartItems.length} bannerDismissed={bannerDismissed} setBannerDismissed={setBannerDismissed} />
      
      <main className="flex-1 flex flex-col w-full relative">
         <Hero setActiveMode={setActiveMode} />
         
         <div id="marketplace" className="bg-gradient-to-b from-earth to-surface scroll-mt-24">
           <ModeSwitcher activeMode={activeMode} setActiveMode={setActiveMode} />
         </div>

         {/* Clearance Deals Header Section (if active) */}
         {activeMode === 'clearance' && (
           <div className="w-full bg-amber-shelf/10 border-y border-amber-shelf/30 px-6 md:px-10 py-5 flex flex-col md:flex-row gap-4 items-center justify-between shadow-inner mt-10 max-w-[1440px] mx-auto rounded-tl-3xl rounded-tr-3xl">
             <div className="font-serif text-charcoal text-xl md:text-2xl flex items-center gap-2"><span className="text-amber-shelf text-2xl">⚡</span> Clearance Auctions — Bulk Only</div>
             <p className="text-sm text-text-muted text-center md:text-left max-w-xl">
               Below wholesale floor rates. Lots unpurchased after 7 days are auto-auctioned. Retail checkout disabled. Priority loading provided for large fleets.
             </p>
             <div className="font-medium text-amber-shelf bg-white shadow-sm border border-amber-shelf/20 px-4 py-2 rounded-lg text-sm shrink-0">
               {filteredListings.length} Active Lots
             </div>
           </div>
         )}

         {/* Filter & Sort Bar */}
         <div className="sticky top-[72px] z-30 bg-surface/90 backdrop-blur-md border-b border-border-light shadow-sm w-full py-2">
            <div className="max-w-[1440px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
               {/* Crop Tabs */}
               <div className="flex gap-6 overflow-x-auto scrollbar-hide py-2 w-full md:w-auto">
                 {['All', 'Grains', 'Vegetables', 'Fruits', 'Pulses', 'Oilseeds', 'Spices'].map(c => (
                   <button 
                     key={c}
                     onClick={() => setActiveCrop(c)}
                     className={`whitespace-nowrap px-1 pb-1 text-sm font-medium transition-colors border-b-2 ${activeCrop === c ? 'text-earth border-earth' : 'text-text-muted border-transparent hover:text-earth'}`}
                   >
                     {c}
                   </button>
                 ))}
               </div>

               {/* Sort & View Toggle */}
               <div className="flex items-center gap-4 w-full md:w-auto shrink-0 justify-end">
                 <select 
                   className="bg-white border border-border-light text-sm p-2 rounded-lg text-text-muted focus:outline-none focus:border-earth cursor-pointer"
                   value={sortBy}
                   onChange={e => setSortBy(e.target.value)}
                 >
                   <option>Newest</option>
                   <option>Price: Low-High</option>
                   <option>Grade: A First</option>
                   <option>Closing Soon</option>
                 </select>
                 
                 <div className="flex bg-white border border-border-light rounded-lg overflow-hidden shrink-0">
                   <button onClick={() => setViewMode('grid')} className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-earth/10 text-earth' : 'text-text-muted hover:bg-surface'}`}>
                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
                   </button>
                   <button onClick={() => setViewMode('list')} className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-earth/10 text-earth' : 'text-text-muted hover:bg-surface'}`}>
                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                   </button>
                 </div>
               </div>
            </div>
         </div>

         {/* Main Content Layout */}
         <div className="max-w-[1440px] mx-auto w-full flex flex-1 flex-col md:flex-row relative">
           
           <Sidebar filters={filters} setFilters={setFilters} activeMode={activeMode} />
           
           <div className="flex-1 p-6 md:p-8 bg-[#FDFDFC]">
             {/* Live Auction banner inject check */}
             {activeMode === 'auction' && (
               <LiveAuctionBanner onClick={() => {
                 const bestAuction = listings.find(l => l.id === 'IND-AUC-031');
                 if (bestAuction) setBidModalLot(bestAuction);
               }} />
             )}
             
             {/* Clearance informational pipeline (first block in clearance mode) */}
             {activeMode === 'clearance' && (
               <div className="bg-white border text-center border-amber-shelf/30 rounded-2xl p-6 md:p-8 mb-8 shadow-sm">
                 <h3 className="font-serif text-xl text-charcoal mb-4 text-left">The Clearance Pipeline</h3>
                 <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 overflow-x-auto py-2">
                    <div className="rounded-xl border border-border-light bg-surface px-4 py-2 text-xs font-semibold whitespace-nowrap text-text-muted shrink-0 shadow-sm">🌱 Harvest</div>
                    <div className="text-border-soft shrink-0">→</div>
                    <div className="rounded-xl border border-border-light bg-surface px-4 py-2 text-xs font-semibold whitespace-nowrap text-text-muted shrink-0 shadow-sm">🛒 Retail Listing</div>
                    <div className="text-border-soft shrink-0">→</div>
                    <div className="rounded-xl border border-border-light bg-surface px-4 py-2 text-xs font-medium whitespace-nowrap text-text-muted italic shrink-0 shadow-sm">[7 days idle]</div>
                    <div className="text-amber-shelf shrink-0 font-bold">→</div>
                    <div className="rounded-xl border-2 border-amber-shelf bg-amber-shelf/10 px-4 py-2 text-xs font-bold whitespace-nowrap text-amber-shelf shadow-md animate-pulse">⚡ Auto-Trigger Bulk Auction</div>
                    <div className="text-amber-shelf shrink-0 font-bold">→</div>
                    <div className="rounded-xl border border-border-light bg-surface px-4 py-2 text-xs font-semibold whitespace-nowrap text-text-muted shadow-sm">🚚 Buyer Pickup (48h)</div>
                 </div>
               </div>
             )}

             <div className="flex justify-between items-center mb-6">
                <div className="text-sm font-medium text-text-muted">Showing {filteredListings.length} certified lots</div>
             </div>

             {/* Grid */}
             {filteredListings.length === 0 ? (
               <div className="h-64 flex flex-col items-center justify-center border-2 border-dashed border-border-light rounded-3xl bg-surface/50">
                 <div className="text-4xl mb-4 opacity-50 text-text-muted">🌾</div>
                 <p className="text-text-muted text-center max-w-sm">No crops match your current filters. Try relaxing your criteria or switching to a different buying mode.</p>
                 <button onClick={() => setFilters({ search: '', priceMax: 300, grade: [], saleType: [], district: [], moistureMax: 100, shelfLife: 'Any', minLot: '' })} className="mt-4 text-earth underline font-medium">Clear All Filters</button>
               </div>
             ) : (
               <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 lg:grid-cols-2 lg:mx-0 xl:grid-cols-3 auto-rows-fr' : 'grid-cols-1 w-full max-w-4xl'}`}>
                 {filteredListings.map(lot => {
                   if (lot.type === 'direct') {
                     return <ProductCard 
                       key={lot.id} 
                       lot={lot} 
                       onAddToCart={handleAddToCart} 
                       onDetails={setDetailModalLot} 
                       isWishlisted={wishlist.includes(lot.id)}
                       toggleWishlist={toggleWishlist}
                     />
                   } else if (lot.type === 'auction') {
                     return <AuctionCard 
                       key={lot.id} 
                       lot={lot} 
                       onBid={setBidModalLot} 
                       onDetails={setDetailModalLot} 
                     />
                   } else {
                     return <ClearanceCard 
                       key={lot.id} 
                       lot={lot} 
                       onBid={setBidModalLot} 
                       onDetails={setDetailModalLot} 
                     />
                   }
                 })}
               </div>
             )}
           </div>
           
         </div>
      </main>

      <Footer />

      {bidModalLot && (
        <BidArenaModal lot={bidModalLot} onClose={() => setBidModalLot(null)} />
      )}
      
      {detailModalLot && (
        <ProductDetailModal 
          lot={detailModalLot} 
          onClose={() => setDetailModalLot(null)} 
          onAddToCart={handleAddToCart}
          onGoToBid={setBidModalLot}
        />
      )}
    </div>
  );
}
