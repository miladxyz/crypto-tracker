'use client';
import React from 'react';
import { RefreshCw } from 'lucide-react';

interface HeaderProps {
  lastUpdate: Date | null;
  currentPage: number;
  totalItems: number;
  isRefreshing?: boolean;
}

export const Header = ({ lastUpdate, currentPage, isRefreshing }: HeaderProps) => {
  const itemsPerPage = 50;
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = currentPage * itemsPerPage;
  
  return (
    <div className="mb-8 text-center">
      <h1 className="text-5xl md:text-6xl font-bold text-white mb-3 tracking-tight">
        Cryptocurrency Prices
      </h1>
      <div className="flex items-center justify-center gap-2 mb-2">
        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
        <p className="text-blue-200 text-sm md:text-base font-medium">
          Showing {startItem}-{endItem} • Live Updates Every 60s
        </p>
      </div>
      {lastUpdate && (
        <p className="text-blue-300/80 text-xs mt-2 flex items-center justify-center gap-2">
          {isRefreshing && <RefreshCw className="w-3 h-3 animate-spin" />}
          Last updated: {lastUpdate.toLocaleTimeString()}
        </p>
      )}
    </div>
  );
};