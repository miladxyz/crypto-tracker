'use client';
import React, { useState, useEffect } from 'react';
import { useCryptoStore } from '../stores/cryptoStore';
import { LoadingSpinner } from './LoadingSpinner';
import { ErrorAlert } from './ErrorAlert';
import { Header } from './Header';
import { CryptoGrid } from './CryptoGrid';
import { Pagination } from './Pagination';
import { RefreshButton } from './RefreshButton';
import { ChevronDown } from 'lucide-react';

export default function CryptoTracker() {
  const { 
    cryptos, 
    loading, 
    error, 
    lastUpdate, 
    currentPage, 
    isRefreshing,
    setCurrentPage,
    fetchCryptoData,
    refetch,
    initializePage
  } = useCryptoStore();

  const [showAll, setShowAll] = useState(false);
  const totalPages = 20;

  useEffect(() => {
    // Initial load
    initializePage(currentPage);

    // Set up interval for auto-refresh
    const interval = setInterval(() => {
      console.log('Auto-refresh triggered at:', new Date().toLocaleTimeString());
      fetchCryptoData(currentPage, true);
    }, 60000);

    return () => clearInterval(interval);
  }, [currentPage]); // Only depend on currentPage

  const displayCryptos = currentPage === 1 && !showAll ? cryptos.slice(0, 10) : cryptos;

  if (loading && cryptos.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <Header 
          lastUpdate={lastUpdate} 
          currentPage={currentPage} 
          totalItems={0}
          isRefreshing={isRefreshing}
        />
        {error && <ErrorAlert message={error} />}
        <CryptoGrid cryptos={displayCryptos} loading={loading && cryptos.length > 0} />
        
        {currentPage === 1 && !showAll && cryptos.length > 10 && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setShowAll(true)}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 flex items-center gap-2 mx-auto border border-white/20 hover:border-blue-400/50"
            >
              <ChevronDown className="w-5 h-5" />
              Show More (40 more)
            </button>
          </div>
        )}
        
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        <RefreshButton onRefresh={refetch} />
      </div>
    </div>
  );
}