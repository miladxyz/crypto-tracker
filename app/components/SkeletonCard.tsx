'use client';
import React from 'react';

export const SkeletonCard = () => (
  <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 animate-pulse">
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-slate-700/60 rounded-full" />
        <div>
          <div className="h-6 w-24 bg-slate-700/60 rounded-lg mb-2" />
          <div className="h-4 w-16 bg-slate-700/60 rounded-md" />
        </div>
      </div>
      <div className="h-8 w-28 bg-slate-700/60 rounded-lg" />
    </div>
    <div className="grid grid-cols-2 gap-4">
      {[...Array(4)].map((_, i) => (
        <div key={i}>
          <div className="h-3 w-20 bg-slate-700/60 rounded mb-2" />
          <div className="h-5 w-16 bg-slate-700/60 rounded-md" />
        </div>
      ))}
    </div>
  </div>
);