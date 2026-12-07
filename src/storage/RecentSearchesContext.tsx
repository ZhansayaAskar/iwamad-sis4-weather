import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { addRecent, removeRecent } from '../lib/recentSearches';
import { loadRecent, saveRecent } from './recentStore';

type RecentSearchesValue = {
  recent: string[];
  add: (city: string) => void;
  remove: (city: string) => void;
};

const RecentSearchesContext = createContext<RecentSearchesValue | null>(null);

export function RecentSearchesProvider({ children }: { children: ReactNode }) {
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    loadRecent().then((saved) => {
      // if a city was added before loading finished, keep it on top
      setRecent((current) => current.reduceRight(addRecent, saved));
    });
  }, []);

  function add(city: string) {
    setRecent((current) => {
      const next = addRecent(current, city);
      saveRecent(next);
      return next;
    });
  }

  function remove(city: string) {
    setRecent((current) => {
      const next = removeRecent(current, city);
      saveRecent(next);
      return next;
    });
  }

  return (
    <RecentSearchesContext.Provider value={{ recent, add, remove }}>
      {children}
    </RecentSearchesContext.Provider>
  );
}

export function useRecentSearches(): RecentSearchesValue {
  const value = useContext(RecentSearchesContext);
  if (!value) throw new Error('useRecentSearches must be used inside RecentSearchesProvider');
  return value;
}