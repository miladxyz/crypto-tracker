'use client';
import React from 'react';
import { RefreshCw } from 'lucide-react';

interface RefreshButtonProps {
  onRefresh: () => void;
}

export const RefreshButton = ({ onRefresh }: RefreshButtonProps) => (
  <div className="mt-8 text-center">
    <button
      onClick={onRefresh}
      className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3.5 rounded-lg transition-all duration-300 flex items-center gap-2 mx-auto shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105"
    >
      <RefreshCw className="w-5 h-5" />
      Refresh Data
    </button>
  </div>
);