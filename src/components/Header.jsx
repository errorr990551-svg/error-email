import React from 'react';

export default function Header({ currentPage, setCurrentPage }) {
  return (
    <header className="bg-brand-dark border-b-4 border-brand-orange text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div 
            className="flex items-center gap-2 cursor-pointer select-none"
            onClick={() => setCurrentPage('home')}
          >
            <div className="bg-brand-orange w-8 h-8 flex items-center justify-center rounded-sm font-bold text-black text-lg">
              e
            </div>
            <span className="font-bold text-xl tracking-tight">
              errorr<span className="text-brand-orange">.market</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-300">
            <button 
              onClick={() => setCurrentPage('search')} 
              className={`hover:text-white transition-colors ${currentPage === 'search' ? 'text-white' : ''}`}
            >
              Categories
            </button>
            <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
            <a href="#for-suppliers" className="hover:text-white transition-colors">For Suppliers</a>
          </nav>

          {/* Action Button */}
          <div>
            <button
              onClick={() => setCurrentPage('post-requirement')}
              className="bg-brand-orange hover:bg-brand-orangeHover text-black font-extrabold px-5 py-2.5 rounded-sm text-xs sm:text-sm tracking-wider uppercase transition-all-200 active:scale-95"
            >
              POST REQUIREMENT
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
