import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-earth text-cream py-16 px-12 mt-20 relative z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.1)]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 font-sans">
        
        {/* Column 1: Brand */}
        <div className="flex flex-col gap-4">
          <div>
            <span className="font-serif text-3xl leading-none">FARMCARE</span>
            <span className="block text-[9px] tracking-[0.2em] uppercase text-cream/50 mt-1">Digital Agricultural Market</span>
          </div>
          <p className="text-sm text-cream/70 mt-2 pr-4 leading-relaxed">
            Connecting India's premium harvests directly with verified buyers. Zero middlemen, complete transparency, certified purely by Govt origin data.
          </p>
        </div>

        {/* Column 2: For Buyers */}
        <div>
          <h4 className="text-wheat-light font-bold text-xs uppercase tracking-widest mb-6">For Buyers</h4>
          <ul className="space-y-3 text-sm text-cream/80">
            <li><button className="hover:text-white transition-colors">Browse Live Marketplace</button></li>
            <li><button className="hover:text-white transition-colors">Participate in Auctions</button></li>
            <li><button className="hover:text-white transition-colors text-amber-shelf font-medium hover:text-amber-shelf/80">Clearance & Bulk Lots</button></li>
            <li><button className="hover:text-white transition-colors border border-white/20 px-2 py-0.5 rounded text-xs mt-1 inline-block">Request Quote</button></li>
          </ul>
        </div>

        {/* Column 3: For Farmers */}
        <div>
          <h4 className="text-wheat-light font-bold text-xs uppercase tracking-widest mb-6">For Farmers</h4>
          <ul className="space-y-3 text-sm text-cream/80">
            <li><button className="hover:text-white transition-colors">How to List Produce</button></li>
            <li><button className="hover:text-white transition-colors">Govt Certification Process</button></li>
            <li><button className="hover:text-white transition-colors">Setting Reserve Prices</button></li>
            <li><button className="hover:text-white transition-colors">Market Demand Heatmaps</button></li>
          </ul>
        </div>

        {/* Column 4: Government & Governance */}
        <div>
          <h4 className="text-wheat-light font-bold text-xs uppercase tracking-widest mb-6">Government & Governance</h4>
          <ul className="space-y-3 text-sm text-cream/80">
            <li><button className="hover:text-white transition-colors">Govt Data Subsystems</button></li>
            <li><button className="hover:text-white transition-colors">APMC Policy Alignments</button></li>
            <li><button className="hover:text-white transition-colors">Open Data Endpoints (BETA)</button></li>
            <div className="bg-white/5 border border-white/10 p-3 rounded-lg flex items-center gap-3 mt-4">
               <div className="w-8 h-8 rounded-full bg-cream-deep/20 flex justify-center items-center text-wheat-light">🏛</div>
               <div className="text-[10px] uppercase tracking-wider">Governed under<br/><span className="text-wheat-light font-bold">NATIONAL GOVT PROTOCOLS</span></div>
            </div>
          </ul>
        </div>
        
      </div>

      <div className="max-w-7xl mx-auto border-t border-cream/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-cream/40">
        <p>© 2025 FARMCARE · Digital Agricultural Market · Bharat</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <button className="hover:text-cream/80 transition-colors">Terms of Trade</button>
          <button className="hover:text-cream/80 transition-colors">Privacy Policy</button>
          <span className="flex items-center gap-1">DPDPA Compliant <div className="w-1.5 h-1.5 rounded-full bg-green-fresh ml-1 shadow-[0_0_8px_green]"></div></span>
        </div>
      </div>
    </footer>
  );
}
