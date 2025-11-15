'use client';
import { create } from 'zustand';
import { Crypto } from '../types/crypto.types';
import { cryptoService } from '../services/crypto.service';
import { indexedDBService } from '../services/indexedDb.service';

interface CryptoStore {
  cryptos: Crypto[];
  loading: boolean;
  error: string | null;
  lastUpdate: Date | null;
  currentPage: number;
  isRefreshing: boolean;
  
  setCurrentPage: (page: number) => void;
  fetchCryptoData: (page: number, showRefreshing?: boolean) => Promise<void>;
  refetch: () => Promise<void>;
  initializePage: (page: number) => Promise<void>;
}

const CACHE_EXPIRY = 5 * 60 * 1000; // 5 minutes

export const useCryptoStore = create<CryptoStore>((set, get) => ({
  cryptos: [],
  loading: true,
  error: null,
  lastUpdate: null,
  currentPage: 1,
  isRefreshing: false,

  setCurrentPage: (page) => {
    set({ currentPage: page });
    // get().initializePage(page);
  },

  initializePage: async (page) => {
    // Try to load from cache first
    try {
      const cached = await indexedDBService.getData(page);
      const now = Date.now();
      
      // Use cache if it exists and is not expired
      if (cached && cached.data && (now - cached.timestamp) < CACHE_EXPIRY) {
        console.log(`Using cached data for page ${page}`);
        set({
          cryptos: cached.data,
          lastUpdate: new Date(cached.timestamp),
          loading: false
        });
        return; // Don't fetch if cache is fresh
      }
    } catch (err) {
      console.error('Cache load error:', err);
    }

    // Cache miss or expired - fetch fresh data
    await get().fetchCryptoData(page, false);
  },

  fetchCryptoData: async (page, showRefreshing = false) => {
    set({ 
      loading: !showRefreshing,
      isRefreshing: showRefreshing 
    });

    try {
      const data = await cryptoService.fetchCryptoData(page, 50);
      
      set({
        cryptos: data,
        lastUpdate: new Date(),
        error: null,
        loading: false,
        isRefreshing: false
      });

      // Save to cache
      await indexedDBService.saveData(page, data);
      console.log(`Data fetched and cached for page ${page} at:`, new Date().toLocaleTimeString());
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : 'An error occurred',
        loading: false,
        isRefreshing: false
      });
    }
  },

  refetch: async () => {
    const { currentPage, fetchCryptoData } = get();
    await fetchCryptoData(currentPage, true);
  }
}));