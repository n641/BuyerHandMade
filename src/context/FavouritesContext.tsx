import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { getProduct } from '../data/catalog';
import { initialFavouriteIds } from '../data/user';
import type { Product } from '../data/types';

interface FavouritesValue {
  ids: string[];
  products: Product[];
  count: number;
  isFavourite: (id: string) => boolean;
  toggle: (id: string) => void;
}

const FavouritesContext = createContext<FavouritesValue | null>(null);

export function FavouritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(initialFavouriteIds);

  const toggle = useCallback((id: string) => {
    setIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  }, []);

  const value = useMemo<FavouritesValue>(() => {
    const products = ids
      .map((id) => getProduct(id))
      .filter((p): p is Product => p != null);
    return {
      ids,
      products,
      count: products.length,
      isFavourite: (id: string) => ids.includes(id),
      toggle,
    };
  }, [ids, toggle]);

  return <FavouritesContext.Provider value={value}>{children}</FavouritesContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- hook co-located with its provider
export function useFavourites(): FavouritesValue {
  const ctx = useContext(FavouritesContext);
  if (!ctx) throw new Error('useFavourites must be used within FavouritesProvider');
  return ctx;
}
