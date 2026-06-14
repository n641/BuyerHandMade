import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { getProduct } from '../data/catalog';
import { initialCartIds } from '../data/user';
import type { Product } from '../data/types';

export interface CartLine {
  product: Product;
  quantity: number;
}

interface CartValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>(() =>
    Object.fromEntries(initialCartIds.map((i) => [i.id, i.quantity])),
  );

  const add = useCallback((id: string, qty = 1) => {
    setItems((m) => ({ ...m, [id]: (m[id] ?? 0) + qty }));
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setItems((m) => {
      const next = { ...m };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setItems((m) => {
      const next = { ...m };
      delete next[id];
      return next;
    });
  }, []);

  const clear = useCallback(() => setItems({}), []);

  const value = useMemo<CartValue>(() => {
    const lines = Object.entries(items)
      .map(([id, quantity]) => {
        const product = getProduct(id);
        return product ? { product, quantity } : null;
      })
      .filter((l): l is CartLine => l !== null);
    const count = lines.reduce((s, l) => s + l.quantity, 0);
    const subtotal = lines.reduce((s, l) => s + l.product.price * l.quantity, 0);
    return { lines, count, subtotal, add, setQty, remove, clear };
  }, [items, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- hook co-located with its provider
export function useCart(): CartValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
