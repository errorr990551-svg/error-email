import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { suppliers, categories } from '../data';

export default function Home({ setCurrentPage, setSelectedSupplierId, setSearchQuery, setSearchCity }) {
  const [activeCategory, setActiveCategory] = useState('Textiles & Garments');
  const [queryInput, setQueryInput] = useState('');
  const [cityInput, setCityInput] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(queryInput || 'clothing manufacturers in Jaipur');
    setSearchCity(cityInput || 'Jaipur');
    setCurrentPage('search');
  };

  const handleTrendingClick = (term, city) => {
    setQueryInput(term);
    setCityInput(city);
    setSearchQuery(term);
    setSearchCity(city);
    setCurrentPage('search');
  };

  // Filter suppliers by category (for mockup, we filter by tags or category)
  // Let's filter by city matching the active tab or just show Jaipur textiles
  const featuredSuppliers = suppliers.filter(s => 
    s.city === 'Jaipur' && 
    (activeCategory === 'Textiles & Garments' ? s.tags.includes('Cotton Kurtis') || s.tags.includes('Bulk Fabric') || s.tags.includes('Ethnic Wear') : true)
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F4F4F5]">
      {/* Hero Section */}
      <section className="relative pt-12 pb-16 px-4 hero-grid-lines bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-blue-600 font-bold tracking-widest text-xs uppercase block mb-4">
            B2B Manufacturing Marketplace
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-none mb-4">
            FIND THE RIGHT <span className="text-blue-600">MANUFACTURER.</span>
            <br />
            NOT A DIRECTORY OF THOUSANDS.
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-sm sm:text-base mb-8">
            Search by product and city. See verified pricing, MCQ and real client results — before you ever pick up the phone.
          </p>

          {/* Search Box */}
          <form 
            onSubmit={handleSearchSubmit} 
            className="flex flex-col sm:flex-row items-stretch bg-white border border-gray-300 rounded-md shadow-sm overflow-hidden max-w-3xl mx-auto mb-4"
          >
            <div className="flex-1 flex items-center px-4 py-3 border-b sm:border-b-0 sm:border-r border-gray-200">
              <Search className="text-gray-400 w-5 h-5 mr-3 shrink-0" />
              <input
                type="text"
                placeholder="What are you sourcing? e.g. cotton kurtis, sheet metal p"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                className="w-full text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
              />
            </div>
            <div className="w-full sm:w-48 flex items-center px-4 py-3">
              <input
                type="text"
                placeholder="City"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                className="w-full text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 text-sm tracking-wide transition-colors shrink-0"
            >
              SEARCH
            </button>
          </form>

          {/* Trending Searches */}
          <div className="text-xs text-gray-500">
            <span className="font-semibold">Trending:</span>{' '}
            <button 
              onClick={() => handleTrendingClick('Clothing manufacturers', 'Jaipur')}
              className="hover:underline hover:text-blue-600"
            >
              Clothing manufacturers Jaipur
            </button>
            {' - '}
            <button 
              onClick={() => handleTrendingClick('Auto components', 'Pune')}
              className="hover:underline hover:text-blue-600"
            >
              Auto components Pune
            </button>
            {' - '}
            <button 
              onClick={() => handleTrendingClick('Packaging', 'Delhi NCR')}
              className="hover:underline hover:text-blue-600"
            >
              Packaging Delhi NCR
            </button>
          </div>
        </div>
      </section>

      {/* Category Navigation Pills */}
      <section className="bg-white border-b border-gray-200 py-4 px-4 sm:px-6 lg:px-8 overflow-x-auto whitespace-nowrap">
        <div className="max-w-7xl mx-auto flex gap-3">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-sm border text-xs font-semibold tracking-tight transition-all-200 ${
                  isActive 
                    ? 'border-blue-200 bg-blue-50 text-blue-600' 
                    : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Suppliers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="text-xl font-extrabold text-gray-900 tracking-wide uppercase mb-2">
          FEATURED SUPPLIERS – {activeCategory.toUpperCase()}, JAIPUR
        </h2>

        {/* Warning Banner */}
        <div className="bg-gray-50 border border-gray-200 rounded-sm py-2.5 px-4 mb-8 text-center text-xs tracking-tight text-gray-400 font-mono">
          Sample/placeholder data for design review - not real supplier information.
        </div>

        {/* Suppliers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredSuppliers.map((supplier) => (
            <div 
              key={supplier.id} 
              className="bg-white rounded-sm border border-gray-200 hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              {/* Card Header & Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-1 gap-2">
                  <h3 className="font-extrabold text-gray-900 tracking-tight text-base sm:text-lg">
                    {supplier.name}
                  </h3>
                  {supplier.gstVerified && (
                    <span className="badge-dashed-green shrink-0 px-2 py-0.5 rounded text-[10px] font-bold font-mono tracking-tight uppercase">
                      ✓ GST VERIFIED
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mb-4">{supplier.location}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {supplier.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="bg-gray-100 text-gray-600 text-[10px] font-semibold px-2 py-1 rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <hr className="border-gray-200 mb-4" />

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <span className="text-[10px] uppercase text-gray-400 block tracking-tight">PRICE RANGE</span>
                    <span className="font-extrabold text-gray-800">
                      ₹{supplier.priceMin}-{supplier.priceMax}/{supplier.priceUnit}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase text-gray-400 block tracking-tight">MCQ</span>
                    <span className="font-extrabold text-gray-800">
                      {supplier.moq} {supplier.moqUnit}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="px-6 pb-6 pt-2 grid grid-cols-2 gap-3 border-t border-gray-50 bg-gray-50/50">
                <button
                  onClick={() => {
                    setSelectedSupplierId(supplier.id);
                    setCurrentPage('profile');
                  }}
                  className="w-full bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 font-extrabold text-[11px] uppercase py-2.5 rounded-sm transition-colors text-center tracking-wider"
                >
                  View Profile
                </button>
                <button
                  onClick={() => {
                    setSelectedSupplierId(supplier.id);
                    setCurrentPage('profile');
                    // Scroll to form if needed
                    setTimeout(() => {
                      document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-[11px] uppercase py-2.5 rounded-sm transition-colors text-center tracking-wider"
                >
                  Get Quote
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
