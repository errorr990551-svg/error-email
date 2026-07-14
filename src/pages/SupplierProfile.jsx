import React, { useState } from 'react';
import { Star, Shield, MapPin, CheckCircle, Package } from 'lucide-react';
import { suppliers } from '../data';

export default function SupplierProfile({ supplierId, setCurrentPage }) {
  const supplier = suppliers.find(s => s.id === supplierId) || suppliers[0];
  const [activeTab, setActiveTab] = useState('Overview & Proof');
  
  // Quote form state
  const [productNeeded, setProductNeeded] = useState('');
  const [quantity, setQuantity] = useState('');
  const [userCity, setUserCity] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmitQuote = (e) => {
    e.preventDefault();
    if (!productNeeded || !quantity || !userCity) {
      alert("Please fill in all the fields.");
      return;
    }
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setProductNeeded('');
    setQuantity('');
    setUserCity('');
    setIsSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[#F4F4F5]">
      
      {/* PROFILE HEADER BLOCK - Screen 4 */}
      <section className="bg-white border-b border-gray-200 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
              {supplier.name}
            </h1>
            <p className="text-sm text-gray-500 mb-4 flex flex-wrap items-center gap-2">
              <span className="font-semibold text-gray-700">{supplier.location}</span>
              <span className="text-gray-300">•</span>
              <span>Est. {supplier.estYear}</span>
              <span className="text-gray-300">•</span>
              <span>{supplier.employees} employees</span>
              <span className="text-gray-300">•</span>
              <span>{supplier.tags.join(', ')}</span>
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              {supplier.gstVerified && (
                <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-300 rounded px-2.5 py-1 text-xs font-bold font-mono tracking-tight">
                  ✓ GST VERIFIED
                </span>
              )}
              {supplier.siteVisitConfirmed && (
                <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-300 rounded px-2.5 py-1 text-xs font-bold font-mono tracking-tight">
                  ✓ SITE VISIT CONFIRMED
                </span>
              )}
            </div>
          </div>

          <button 
            onClick={() => {
              document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs tracking-wider uppercase px-6 py-3 rounded-sm shadow-sm transition-colors shrink-0"
          >
            Send Enquiry
          </button>
        </div>
      </section>

      {/* TAB NAVIGATION */}
      <section className="bg-white border-b border-gray-200 sticky top-[68px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {['Overview & Proof', 'Products', 'Certifications', 'Reviews'].map(tab => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 text-xs sm:text-sm font-extrabold tracking-wider uppercase border-b-2 transition-all-200 focus:outline-none ${
                    isActive 
                      ? 'border-blue-600 text-blue-600' 
                      : 'border-transparent text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* MAIN SPLIT AREA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN - CONTENT CHANGING BY TAB */}
          <div className="lg:col-span-2 space-y-6">
            
            {activeTab === 'Overview & Proof' && (
              <div className="space-y-6">
                <div className="bg-white border border-gray-200 p-6 rounded-sm shadow-sm">
                  <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Verified Results</h2>
                  
                  {/* Warning Banner */}
                  <div className="bg-gray-50 border border-gray-200 rounded-sm py-2 px-4 mb-6 text-xs text-gray-400 font-mono">
                    Sample/placeholder data for design review - not real supplier information.
                  </div>

                  {/* Monthly Enquiries Graph Box */}
                  <div className="bg-emerald-50/50 border border-emerald-100 p-6 rounded-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 text-emerald-800 font-extrabold text-3xl font-mono mb-2">
                        <span>{supplier.monthlyEnquiriesStart}</span>
                        <span className="text-xl text-emerald-500 font-normal">→</span>
                        <span>{supplier.monthlyEnquiriesEnd}</span>
                      </div>
                      <p className="text-xs text-emerald-900 leading-relaxed max-w-md">
                        Monthly buyer enquiries, over 6 months on platform. Verified via platform analytics, not self-reported.
                      </p>
                    </div>
                  </div>

                  {/* Highlights Boxes Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-emerald-50/30 border border-emerald-100/50 p-4 rounded-sm">
                      <span className="text-xl font-extrabold text-emerald-800 flex items-center gap-1 font-mono">
                        {supplier.rating}★
                      </span>
                      <span className="text-[10px] text-gray-500 block uppercase font-bold tracking-wider mt-1">
                        {supplier.reviewsCount} buyer reviews
                      </span>
                    </div>

                    <div className="bg-emerald-50/30 border border-emerald-100/50 p-4 rounded-sm">
                      <span className="text-xl font-extrabold text-emerald-800 font-mono">
                        {supplier.deliveryRate}%
                      </span>
                      <span className="text-[10px] text-gray-500 block uppercase font-bold tracking-wider mt-1">
                        On-time delivery
                      </span>
                    </div>

                    <div className="bg-emerald-50/30 border border-emerald-100/50 p-4 rounded-sm">
                      <span className="text-xl font-extrabold text-emerald-800 font-mono">
                        {supplier.yearsInBusiness} yrs
                      </span>
                      <span className="text-[10px] text-gray-500 block uppercase font-bold tracking-wider mt-1">
                        In business
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Products' && (
              <div className="bg-white border border-gray-200 p-6 rounded-sm shadow-sm">
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Product Catalog</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {supplier.products.map(product => (
                    <div key={product.id} className="border border-gray-100 rounded-sm overflow-hidden flex flex-col justify-between hover:shadow-sm transition-shadow">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-40 object-cover bg-gray-100" 
                      />
                      <div className="p-4">
                        <h3 className="font-bold text-gray-800 text-sm mb-1">{product.name}</h3>
                        <p className="text-xs text-gray-500">{product.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'Certifications' && (
              <div className="bg-white border border-gray-200 p-6 rounded-sm shadow-sm">
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Certifications & Verifications</h2>
                {supplier.certifications.length > 0 ? (
                  <ul className="space-y-4">
                    {supplier.certifications.map((cert, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm text-gray-600">
                        <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-gray-400 font-mono">No certificates uploaded by supplier yet.</p>
                )}
              </div>
            )}

            {activeTab === 'Reviews' && (
              <div className="bg-white border border-gray-200 p-6 rounded-sm shadow-sm">
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Buyer Feedback</h2>
                {supplier.reviewsList.length > 0 ? (
                  <div className="space-y-6">
                    {supplier.reviewsList.map(review => (
                      <div key={review.id} className="border-b border-gray-100 pb-4 last:border-b-0 last:pb-0">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-sm text-gray-800">{review.author}</span>
                          <span className="text-xs text-gray-400 font-mono">{review.date}</span>
                        </div>
                        <div className="flex items-center gap-1 text-amber-500 mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-3.5 h-3.5 ${i < Math.floor(review.rating) ? 'fill-current' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed italic">"{review.comment}"</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-gray-400 font-mono">No buyer reviews available yet.</p>
                )}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN - GET QUOTE FORM - Screen 4 */}
          <div id="quote-form" className="self-start">
            <div className="bg-white border border-gray-200 rounded-sm shadow-sm p-6">
              <h2 className="text-base font-extrabold text-gray-800 tracking-tight mb-4">
                Get a quote from this supplier
              </h2>
              
              {isSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-sm text-gray-800 mb-2">Enquiry Sent!</h3>
                  <p className="text-xs text-gray-500 mb-6">
                    {supplier.name} has been notified. They typically respond within 24 hours.
                  </p>
                  <button
                    onClick={resetForm}
                    className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-extrabold text-xs uppercase py-2.5 rounded-sm transition-colors tracking-wider"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitQuote} className="space-y-4">
                  {/* PRODUCT NEEDED */}
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                      PRODUCT NEEDED
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Cotton kurtis, printed"
                      value={productNeeded}
                      onChange={(e) => setProductNeeded(e.target.value)}
                      className="w-full text-sm border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      required
                    />
                  </div>

                  {/* QUANTITY */}
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                      QUANTITY
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 1000 pcs"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full text-sm border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      required
                    />
                  </div>

                  {/* YOUR CITY */}
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                      YOUR CITY
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Mumbai"
                      value={userCity}
                      onChange={(e) => setUserCity(e.target.value)}
                      className="w-full text-sm border border-gray-300 rounded-sm px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase py-3 rounded-sm tracking-wider transition-all-200 active:scale-[0.98]"
                  >
                    Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
