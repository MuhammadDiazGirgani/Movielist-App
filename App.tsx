import React from 'react';
import RootNavigator from './src/navigation/RootNavigator';
import { WatchlistProvider } from './src/context/WatchlistContext';
import { LanguageProvider } from './src/context/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <WatchlistProvider>
        <RootNavigator />
      </WatchlistProvider>
    </LanguageProvider>
  );
}
