'use client';
import React from 'react';
import { RefreshCw } from 'lucide-react';

export const LoadingSpinner = () => (
  <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
    <div className="text-center">
      <div className="relative inline-block">
        <RefreshCw className="w-16 h-16 text-blue-400 animate-spin mb-4" />
        <div className="absolute inset-0 w-16 h-16 bg-blue-400/20 rounded-full blur-xl animate-pulse"></div>
      </div>
      <p className="text-white text-xl font-semibold">Loading cryptocurrency data...</p>
      <p className="text-blue-300 text-sm mt-2">Please wait a moment</p>
    </div>
  </div>
);