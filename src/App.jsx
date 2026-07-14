import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import SupplierProfile from './pages/SupplierProfile';
import PostRequirement from './pages/PostRequirement';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedSupplierId, setSelectedSupplierId] = useState('ramesh-textile-mills');
  const [searchQuery, setSearchQuery] = useState('clothing manufacturers in Jaipur');
  const [searchCity, setSearchCity] = useState('Jaipur');

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            setCurrentPage={setCurrentPage} 
            setSelectedSupplierId={setSelectedSupplierId}
            setSearchQuery={setSearchQuery}
            setSearchCity={setSearchCity}
          />
        );
      case 'search':
        return (
          <SearchResults 
            setCurrentPage={setCurrentPage} 
            setSelectedSupplierId={setSelectedSupplierId}
            searchQuery={searchQuery}
            searchCity={searchCity}
          />
        );
      case 'profile':
        return (
          <SupplierProfile 
            supplierId={selectedSupplierId} 
            setCurrentPage={setCurrentPage}
          />
        );
      case 'post-requirement':
        return (
          <PostRequirement 
            setCurrentPage={setCurrentPage}
            setSelectedSupplierId={setSelectedSupplierId}
          />
        );
      default:
        return (
          <Home 
            setCurrentPage={setCurrentPage} 
            setSelectedSupplierId={setSelectedSupplierId}
            setSearchQuery={setSearchQuery}
            setSearchCity={setSearchCity}
          />
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F4F4F5]">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      
      {/* Footer matching standard clean B2B portal footers */}
      <footer className="bg-brand-dark text-gray-400 py-8 border-t border-gray-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs">
          <p className="mb-2">© 2026 errorr.market B2B Manufacturing Marketplace. All rights reserved.</p>
          <div className="flex justify-center gap-4 text-gray-500 font-mono mt-2">
            <span>Verified Pricing</span>
            <span>•</span>
            <span>Real-time Matching</span>
            <span>•</span>
            <span>GST Verified Database</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
