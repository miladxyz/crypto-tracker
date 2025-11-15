'use client';
import React from 'react';
import { Crypto } from '../types/crypto.types';
import { CryptoCard } from './CryptoCard';
import { SkeletonCard } from './SkeletonCard';

interface CryptoGridProps {
  cryptos: Crypto[];
  loading: boolean;
}

export const CryptoGrid = ({ cryptos, loading }: CryptoGridProps) => {
  if (loading) {
    return (
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-2">
        {[...Array(10)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-2">
      {cryptos.map((crypto) => (
        <CryptoCard key={crypto.id} crypto={crypto} />
      ))}
    </div>
  );
};
