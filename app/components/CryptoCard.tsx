'use client';
import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Crypto } from '../types/crypto.types';
import { formatPrice, formatPercent, formatMarketCap } from '../utils/formatters';

interface CryptoCardProps {
  crypto: Crypto;
}

export const CryptoCard = ({ crypto }: CryptoCardProps) => {
  const quote = crypto.quotes?.find(q => q.name === 'USD');

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:border-blue-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-0.5">
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/30">
            {crypto.cmcRank}
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">{crypto.name}</h3>
            <p className="text-blue-200 text-sm font-medium">{crypto.symbol}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-white">
            {formatPrice(quote?.price || 0)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
          <p className="text-blue-200/70 text-xs mb-1 font-medium">24h Change</p>
          <div
            className={`flex items-center gap-1 ${
              (quote?.percentChange24h || 0) >= 0
                ? 'text-green-400'
                : 'text-red-400'
            }`}
          >
            {(quote?.percentChange24h || 0) >= 0 ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span className="font-bold">
              {formatPercent(Math.abs(quote?.percentChange24h || 0))}%
            </span>
          </div>
        </div>

        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
          <p className="text-blue-200/70 text-xs mb-1 font-medium">Market Cap</p>
          <p className="text-white font-bold">
            {formatMarketCap(quote?.marketCap || 0)}
          </p>
        </div>

        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
          <p className="text-blue-200/70 text-xs mb-1 font-medium">Volume (24h)</p>
          <p className="text-white font-semibold text-sm">
            {formatMarketCap(quote?.volume24h || 0)}
          </p>
        </div>

        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
          <p className="text-blue-200/70 text-xs mb-1 font-medium">7d Change</p>
          <p
            className={`font-bold ${
              (quote?.percentChange7d || 0) >= 0
                ? 'text-green-400'
                : 'text-red-400'
            }`}
          >
            {formatPercent(quote?.percentChange7d)}%
          </p>
        </div>
      </div>
    </div>
  );
};