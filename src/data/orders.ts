import type { Order } from './types';
import { getProduct } from './catalog';

/** Build an order item snapshot from a catalog product. */
function item(productId: string, quantity: number) {
  const p = getProduct(productId)!;
  return { productId, name: p.name, image: p.image, price: p.price, quantity };
}

function withTotals(
  partial: Omit<Order, 'subtotal' | 'total'> & { shipping: number },
): Order {
  const subtotal = partial.items.reduce((sum, it) => sum + it.price * it.quantity, 0);
  return { ...partial, subtotal, total: subtotal + partial.shipping };
}

export const orders: Order[] = [
  withTotals({
    id: 'HM-10248',
    date: '2026-06-08',
    status: 'awaiting-payment',
    provider: 'Clay & Co.',
    shipping: 40,
    items: [item('p-vase-stoneware', 1), item('p-mug-ombre', 2)],
  }),
  withTotals({
    id: 'HM-10239',
    date: '2026-06-02',
    status: 'verified',
    provider: 'Luna Handmade',
    shipping: 35,
    items: [item('p-earrings', 1)],
  }),
  withTotals({
    id: 'HM-10221',
    date: '2026-05-21',
    status: 'confirmed',
    provider: 'Woven Stories',
    shipping: 50,
    items: [item('p-basket', 1), item('p-beanie', 1)],
  }),
  withTotals({
    id: 'HM-10205',
    date: '2026-05-04',
    status: 'completed',
    provider: 'Terra Studio',
    shipping: 40,
    items: [item('p-candles', 1), item('p-coasters', 2)],
  }),
  withTotals({
    id: 'HM-10182',
    date: '2026-04-15',
    status: 'rejected',
    provider: 'Clay & Co.',
    shipping: 40,
    items: [item('p-vase-blue', 1)],
  }),
];

export const getOrder = (id: string) => orders.find((o) => o.id === id);
