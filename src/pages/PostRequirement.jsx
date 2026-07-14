import React, { useState, useMemo } from 'react';
import { CheckCircle, Sparkles } from 'lucide-react';
import { suppliers } from '../data';

export default function PostRequirement({ setCurrentPage, setSelectedSupplierId }) {
  const [productNeeded, setProductNeeded] = useState('');
  const [quantity, setQuantity] = useState('');
  const [preferredCity, setPreferredCity] = useState('');
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Dynamic Matching Logic
  const matchedSuppliers = useMemo(() => {
    if (!productNeeded.trim()) {
      // If nothing is entered, show a default set of verified suppliers (e.g., Jaipur textiles)
      return suppliers.filter(s => s.gstVerified).slice(0, 3);
    }

    const keyword = productNeeded.toLowerCase();
    
    // Filter suppliers by name, tags, or products list description
    const filtered = suppliers.filter(s => {
      const matchName = s.name.toLowerCase().includes(keyword);
      const matchTags = s.tags.some(t => t.toLowerCase().includes(keyword));
      const matchProducts = s.products.some(p => p.name.toLowerCase().includes(keyword) || p.desc.toLowerCase().includes(keyword));
      
      return matchName || matchTags || matchProducts;
    });

    // Fallback if no direct keyword matches, show default top 3 verified
    return filtered.length > 0 ? filtered : suppliers.filter(s => s.gstVerified).slice(0, 3);
  }, [productNeeded]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!productNeeded || !quantity) {
      alert("Please fill out the product details and quantity.");
      return;
    }
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setProductNeeded('');
    setQuantity('');
    setPreferredCity('');
    setAdditionalDetails('');
    setIsSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[#F4F4F5]">
      
      {/* DEEP BLUE HERO BANNER - Screen 5 */}
      <section className="bg-[#1E3A8A] text-white py-12 px-4 sm:px-6 lg:px-8 text-center border-b border-blue-900">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3">
            POST YOUR REQUIREMENT ONCE.
          </h1>
          <p className="text-blue-200 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Get quotes from multiple verified manufacturers — no need to contact each one separately.
          </p>
        </div>
      </section>

      {/* FORM AND MATCHED LISTING SPLIT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* LEFT SIDE: FORM CONTAINER */}
          <div className="bg-white border border-gray-200 rounded-sm shadow-sm p-6 sm:p-8">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">Requirement Posted!</h2>
                <p className="text-sm text-gray-500 mb-8 max-w-md mx-auto">
                  Your requirements have been successfully broadcast to our verified network of suppliers. Matches will contact you directly with quotes.
                </p>
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => setCurrentPage('home')}
                    className="px-6 py-2.5 border border-gray-300 text-gray-700 text-sm font-semibold rounded-sm hover:bg-gray-50"
                  >
                    Back to Home
                  </button>
                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-sm hover:bg-blue-700"
                  >
                    Post Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* WHAT DO YOU NEED MANUFACTURED */}
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    WHAT DO YOU NEED MANUFACTURED?
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Cotton kurtis, printed, export quality"
                    value={productNeeded}
                    onChange={(e) => setProductNeeded(e.target.value)}
                    className="w-full text-sm border border-gray-300 rounded-sm px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    required
                  />
                  <span className="text-[10px] text-gray-400 mt-1 block">
                    Type keywords to see matched suppliers live on the right
                  </span>
                </div>

                {/* QUANTITY REQUIRED */}
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    QUANTITY REQUIRED
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 2000 pcs / month"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full text-sm border border-gray-300 rounded-sm px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    required
                  />
                </div>

                {/* PREFERRED CITY / REGION */}
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    PREFERRED CITY / REGION
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Jaipur, Rajasthan"
                    value={preferredCity}
                    onChange={(e) => setPreferredCity(e.target.value)}
                    className="w-full text-sm border border-gray-300 rounded-sm px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* ADDITIONAL DETAILS */}
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    ADDITIONAL DETAILS
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Fabric type, budget, timeline..."
                    value={additionalDetails}
                    onChange={(e) => setAdditionalDetails(e.target.value)}
                    className="w-full text-sm border border-gray-300 rounded-sm px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase py-3.5 rounded-sm tracking-wider transition-all-200 active:scale-[0.98]"
                >
                  Post Requirement
                </button>

              </form>
            )}
          </div>

          {/* RIGHT SIDE: MATCHED SUPPLIERS PANEL */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold text-gray-700 uppercase tracking-widest flex items-center gap-1.5">
                Matched Suppliers <span className="text-gray-400 font-normal font-mono text-[10px]">{'{AUTO-UPDATES AS YOU TYPE}'}</span>
              </h2>
              {productNeeded.trim() && (
                <span className="text-[10px] text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-sm font-semibold flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Live matched
                </span>
              )}
            </div>

            {/* List of Matched Cards */}
            <div className="space-y-3">
              {matchedSuppliers.map((supplier) => (
                <div 
                  key={supplier.id}
                  onClick={() => {
                    setSelectedSupplierId(supplier.id);
                    setCurrentPage('profile');
                  }}
                  className="bg-white border border-gray-200 hover:border-blue-400 rounded-sm p-4 flex justify-between items-center cursor-pointer hover:shadow-sm transition-all-200"
                >
                  <div>
                    <h3 className="font-extrabold text-gray-800 text-sm tracking-tight hover:text-blue-600">
                      {supplier.name}
                    </h3>
                    <p className="text-[11px] text-gray-500 mt-0.5">{supplier.location}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {supplier.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="text-[9px] bg-gray-150 text-gray-500 font-semibold px-1.5 py-0.5 rounded-sm">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <span className="shrink-0 flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded px-2 py-1 text-[10px] font-bold font-mono tracking-tight uppercase">
                    ✓ VERIFIED
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
