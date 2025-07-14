// src/context/WatchlistContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Movie = {
  id: number;
  title: string;
  poster_path: string;
};

type WatchlistContextType = {
  watchlist: Movie[];
  addToWatchlist: (movie: Movie) => void;
  removeFromWatchlist: (id: number) => void;
};

const WatchlistContext = createContext<WatchlistContextType>({
  watchlist: [],
  addToWatchlist: () => {},
  removeFromWatchlist: () => {},
});

export const WatchlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [watchlist, setWatchlist] = useState<Movie[]>([]);

  // ✅ Load dari AsyncStorage saat pertama kali app dibuka
  useEffect(() => {
    const loadWatchlist = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem('@watchlist');
        if (jsonValue != null) {
          setWatchlist(JSON.parse(jsonValue));
        }
      } catch (e) {
        console.error('Failed to load watchlist:', e);
      }
    };
    loadWatchlist();
  }, []);

  // ✅ Simpan ke AsyncStorage setiap kali watchlist berubah
  useEffect(() => {
    const saveWatchlist = async () => {
      try {
        await AsyncStorage.setItem('@watchlist', JSON.stringify(watchlist));
      } catch (e) {
        console.error('Failed to save watchlist:', e);
      }
    };
    saveWatchlist();
  }, [watchlist]);

  const addToWatchlist = (movie: Movie) => {
    setWatchlist((prev) => {
      const exists = prev.some((m) => m.id === movie.id);
      return exists ? prev : [...prev, movie];
    });
  };

  const removeFromWatchlist = (id: number) => {
    setWatchlist((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <WatchlistContext.Provider value={{ watchlist, addToWatchlist, removeFromWatchlist }}>
      {children}
    </WatchlistContext.Provider>
  );
};

export const useWatchlist = () => useContext(WatchlistContext);
