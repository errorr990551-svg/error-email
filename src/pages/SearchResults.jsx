import React, { useState, useMemo } from 'react';
import { Check, X } from 'lucide-react';
import { suppliers } from '../data';

export default function SearchResults({ 
  setCurrentPage, 
  setSelectedSupplierId, 
  searchQuery, 
  searchCity 
}) {
  // Filters State
  const [selectedCities, setSelectedCities] = useState([searchCity || 'Jaipur']);
  const [gstOnly, setGstOnly] = useState(true);
  const [selectedMoqRange, setSelectedMoqRange] = useState('100-500'); // 'under-100', '100-500', '500-plus'
  const [selectedPriceRanges, setSelectedPriceRanges] = useState(['200-500']); // 'under-200', '200-500'
  const [sortBy, setSortBy] = useState('Most relevant');

  // Compare State
  const [comparedSupplierIds, setComparedSupplierIds] = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  // Toggle cities
  const handleCityToggle = (city) => {
    setSelectedCities(prev => 
      prev.includes(city) ? prev.filter(c => c !== city) : [...prev, city]
    );
  };

  // Toggle price ranges
  const handlePriceRangeToggle = (range) => {
    setSelectedPriceRanges(prev => 
      prev.includes(range) ? prev.filter(r => r !== range) : [...prev, range]
    );
  };

  // Handle Compare check
  const handleCompareToggle = (id) => {
    setComparedSupplierIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // Filtered suppliers list
  const filteredSuppliers = useMemo(() => {
    return suppliers.filter(supplier => {
      // City Filter
      if (selectedCities.length > 0 && !selectedCities.includes(supplier.city)) {
        return false;
      }

      // GST Verification Filter
      if (gstOnly && !supplier.gstVerified) {
        return false;
      }

      // MOQ Filter
      if (selectedMoqRange === 'under-100') {
        if (supplier.moq >= 100) return false;
      } else if (selectedMoqRange === '100-500') {
        if (supplier.moq < 100 || supplier.moq > 500) return false;
      } else if (selectedMoqRange === '500-plus') {
        if (supplier.moq <= 500) return false;
      }

      // Price Filter
      if (selectedPriceRanges.length > 0) {
        const matchesAnyPrice = selectedPriceRanges.some(range => {
          if (range === 'under-200') {
            return supplier.priceMin < 200;
          }
          if (range === '200-500') {
            return supplier.priceMin >= 200 && supplier.priceMin <= 500;
          }
          return false;
        });
        if (!matchesAnyPrice) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'Price: Low to High') {
        return a.priceMin - b.priceMin;
      }
      if (sortBy === 'Price: High to Low') {
        return b.priceMin - a.priceMin;
      }
      if (sortBy === 'Rating') {
        return b.rating - a.rating;
      }
      return 0; // Most relevant default
    });
  }, [selectedCities, gstOnly, selectedMoqRange, selectedPriceRanges, sortBy]);

  // Suppliers being compared
  const comparedSuppliers = useMemo(() => {
    return suppliers.filter(s => comparedSupplierIds.includes(s.id));
  }, [comparedSupplierIds]);

  return (
    <div className="min-h-screen bg-[#F4F4F5] pt-6 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* LEFT SIDEBAR FILTERS - Screen 3 */}
          <aside className="w-full lg:w-64 shrink-0 bg-white border border-gray-200 p-6 rounded-sm shadow-sm self-start">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Filters</h2>

            {/* City Filters */}
            <div className="mb-6">
              <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">City</h3>
              <div className="space-y-2">
                {['Jaipur', 'Ahmedabad', 'Surat'].map(city => (
                  <label key={city} className="flex items-center gap-3 cursor-pointer text-sm text-gray-600 select-none">
                    <input 
                      type="checkbox"
                      checked={selectedCities.includes(city)}
                      onChange={() => handleCityToggle(city)}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span>{city}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Verification Filters */}
            <div className="mb-6">
              <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">Verification</h3>
              <label className="flex items-center gap-3 cursor-pointer text-sm text-gray-600 select-none">
                <input 
                  type="checkbox"
                  checked={gstOnly}
                  onChange={(e) => setGstOnly(e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span>GST Verified only</span>
              </label>
            </div>

            {/* MOQ Filters */}
            <div className="mb-6">
              <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">MOQ</h3>
              <div className="space-y-2">
                {[
                  { value: 'under-100', label: 'Under 100 pcs' },
                  { value: '100-500', label: '100 - 500 pcs' },
                  { value: '500-plus', label: '500+ pcs' }
                ].map(opt => (
                  <label key={opt.value} className="flex items-center gap-3 cursor-pointer text-sm text-gray-600 select-none">
                    <input 
                      type="radio"
                      name="moq"
                      checked={selectedMoqRange === opt.value}
                      onChange={() => setSelectedMoqRange(opt.value)}
                      className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range Filters */}
            <div>
              <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">Price Range</h3>
              <div className="space-y-2">
                {[
                  { value: 'under-200', label: 'Under ₹200' },
                  { value: '200-500', label: '₹200 - 500' }
                ].map(opt => (
                  <label key={opt.value} className="flex items-center gap-3 cursor-pointer text-sm text-gray-600 select-none">
                    <input 
                      type="checkbox"
                      checked={selectedPriceRanges.includes(opt.value)}
                      onChange={() => handlePriceRangeToggle(opt.value)}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* RIGHT CONTENT PANEL - Screen 3 */}
          <main className="flex-1">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-xs text-gray-400 font-mono tracking-tight">
                  Showing {filteredSuppliers.length} of {suppliers.length} suppliers
                </p>
                <h1 className="text-base sm:text-lg font-bold text-gray-700 tracking-tight">
                  {filteredSuppliers.length} manufacturers found for "{searchQuery}"
                </h1>
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2 self-end sm:self-auto text-xs font-semibold text-gray-600">
                <span>Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white border border-gray-300 rounded px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option>Most relevant</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Rating</option>
                </select>
              </div>
            </div>

            {/* Warning Banner */}
            <div className="bg-gray-50 border border-gray-200 rounded-sm py-2 px-4 mb-4 text-xs text-gray-400 font-mono">
              Sample/placeholder data for design review - not real supplier information.
            </div>

            {/* Horizontal Result Cards */}
            <div className="space-y-4">
              {filteredSuppliers.length === 0 ? (
                <div className="bg-white border border-gray-200 p-12 text-center rounded-sm">
                  <p className="text-gray-500 font-medium">No suppliers match your active filter settings.</p>
                  <button 
                    onClick={() => {
                      setSelectedCities([]);
                      setGstOnly(false);
                      setSelectedMoqRange('');
                      setSelectedPriceRanges([]);
                    }}
                    className="mt-4 text-blue-600 hover:underline font-bold text-sm"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                filteredSuppliers.map(supplier => {
                  const isCompared = comparedSupplierIds.includes(supplier.id);
                  return (
                    <div 
                      key={supplier.id}
                      className="bg-white border border-gray-200 rounded-sm shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                    >
                      {/* Left: Supplier Details */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1 flex-wrap">
                          <h2 
                            onClick={() => {
                              setSelectedSupplierId(supplier.id);
                              setCurrentPage('profile');
                            }}
                            className="font-extrabold text-gray-900 tracking-tight text-base cursor-pointer hover:text-blue-600 hover:underline"
                          >
                            {supplier.name}
                          </h2>
                          {supplier.gstVerified && (
                            <span className="badge-dashed-green px-2 py-0.5 rounded text-[10px] font-bold font-mono tracking-tight uppercase">
                              ✓ GST VERIFIED
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mb-3">
                          {supplier.location} • {supplier.yearsInBusiness} yrs in business
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                          {supplier.tags.map(tag => (
                            <span 
                              key={tag}
                              className="bg-gray-100 text-gray-600 text-[10px] font-semibold px-2 py-1 rounded-sm"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right: Metrics and Actions */}
                      <div className="w-full md:w-auto flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-gray-100">
                        <div className="text-right">
                          <span className="text-xs font-extrabold text-gray-800">
                            ₹{supplier.priceMin}-{supplier.priceMax}/{supplier.priceUnit}
                          </span>
                          <span className="text-xs text-gray-400 mx-2">•</span>
                          <span className="text-xs font-semibold text-gray-600">
                            MCQ {supplier.moq} {supplier.moqUnit}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          {/* Compare Button/Checkbox */}
                          <button
                            onClick={() => handleCompareToggle(supplier.id)}
                            className={`flex items-center gap-1.5 px-3 py-2 rounded-sm border text-[11px] font-extrabold tracking-wider uppercase transition-colors ${
                              isCompared 
                                ? 'bg-blue-50 border-blue-400 text-blue-600' 
                                : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
                            }`}
                          >
                            <span className={`w-3.5 h-3.5 flex items-center justify-center border rounded-sm ${
                              isCompared ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-400'
                            }`}>
                              {isCompared && <Check className="w-2.5 h-2.5 stroke-[4px]" />}
                            </span>
                            Compare
                          </button>

                          {/* Get Quote Button */}
                          <button
                            onClick={() => {
                              setSelectedSupplierId(supplier.id);
                              setCurrentPage('profile');
                              setTimeout(() => {
                                document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth' });
                              }, 100);
                            }}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-[11px] uppercase px-4 py-2 rounded-sm tracking-wider transition-colors"
                          >
                            Get Quote
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </main>
        </div>
      </div>

      {/* FLOATING BOTTOM COMPARISON BAR - Screen 3 */}
      {comparedSupplierIds.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-[#1E2022] border-t-2 border-brand-orange text-white py-4 px-6 z-40 animate-slide-up shadow-2xl">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold">
                <span className="text-brand-orange font-extrabold">{comparedSupplierIds.length} selected</span>
                {' '}— compare price, MCQ & ratings side by side
              </span>
              <button 
                onClick={() => setComparedSupplierIds([])}
                className="text-gray-400 hover:text-white p-1"
                title="Clear comparison selection"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={() => setShowCompareModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase px-5 py-2.5 rounded-sm tracking-wider transition-colors shadow-md"
            >
              Compare Now
            </button>
          </div>
        </div>
      )}

      {/* COMPARISON MODAL DETAIL POPUP */}
      {showCompareModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-md shadow-2xl w-full max-w-4xl max-h-[85vh] overflow-y-auto p-6 relative">
            <button 
              onClick={() => setShowCompareModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1.5 rounded-full hover:bg-gray-100"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-lg font-bold text-gray-800 mb-6">Supplier Comparison</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="p-3 text-gray-500 font-bold uppercase tracking-wider">Features</th>
                    {comparedSuppliers.map(s => (
                      <th key={s.id} className="p-3 text-gray-800 font-extrabold text-sm">{s.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Location</td>
                    {comparedSuppliers.map(s => (
                      <td key={s.id} className="p-3">{s.location}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">GST Verified</td>
                    {comparedSuppliers.map(s => (
                      <td key={s.id} className="p-3">
                        {s.gstVerified ? (
                          <span className="text-green-600 font-bold">✓ Active</span>
                        ) : (
                          <span className="text-red-500 font-medium">No</span>
                        )}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Price Range</td>
                    {comparedSuppliers.map(s => (
                      <td key={s.id} className="p-3 font-mono font-bold">
                        ₹{s.priceMin}-{s.priceMax}/{s.priceUnit}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Minimum Order Qty (MCQ)</td>
                    {comparedSuppliers.map(s => (
                      <td key={s.id} className="p-3 font-mono">
                        {s.moq} {s.moqUnit}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Platform Analytics</td>
                    {comparedSuppliers.map(s => (
                      <td key={s.id} className="p-3">
                        <span className="text-green-600 font-bold font-mono">+{((s.monthlyEnquiriesEnd - s.monthlyEnquiriesStart) / s.monthlyEnquiriesStart * 100).toFixed(0)}%</span> Growth
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Rating</td>
                    {comparedSuppliers.map(s => (
                      <td key={s.id} className="p-3 font-bold text-amber-500">
                        {s.rating}★ ({s.reviewsCount} reviews)
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">On-Time Delivery</td>
                    {comparedSuppliers.map(s => (
                      <td key={s.id} className="p-3 font-mono font-bold text-emerald-600">{s.deliveryRate}%</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-gray-600">Certifications</td>
                    {comparedSuppliers.map(s => (
                      <td key={s.id} className="p-3">
                        <ul className="list-disc list-inside space-y-1 text-gray-500">
                          {s.certifications.length > 0 
                            ? s.certifications.map(c => <li key={c}>{c}</li>)
                            : <li>None uploaded</li>
                          }
                        </ul>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button 
                onClick={() => {
                  setComparedSupplierIds([]);
                  setShowCompareModal(false);
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-sm hover:bg-gray-50 font-semibold"
              >
                Clear Selections
              </button>
              <button 
                onClick={() => setShowCompareModal(false)}
                className="px-4 py-2 bg-blue-600 text-white rounded-sm hover:bg-blue-700 font-bold"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
