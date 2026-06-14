import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { orders as seedOrders } from '../data/orders';
import type { Order } from '../data/types';

interface OrdersValue {
  orders: Order[];
  getOrder: (id: string) => Order | undefined;
  /** Prepend a newly placed order (UI-only stand-in for the place_order RPC). */
  placeOrder: (order: Order) => void;
}

const OrdersContext = createContext<OrdersValue | null>(null);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(seedOrders);

  const placeOrder = useCallback((order: Order) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const value = useMemo<OrdersValue>(
    () => ({ orders, getOrder: (id) => orders.find((o) => o.id === id), placeOrder }),
    [orders, placeOrder],
  );
  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- hook co-located with its provider
export function useOrders(): OrdersValue {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error('useOrders must be used within OrdersProvider');
  return ctx;
}
