import type { IconName } from '../components/Icon';
import type { Localized } from '../lib/localize';

export type CategorySlug =
  | 'ceramics'
  | 'jewelry'
  | 'home-living'
  | 'textiles'
  | 'leather'
  | 'woodwork'
  | 'candles';

export interface Category {
  slug: CategorySlug;
  icon: IconName;
  productCount: number;
}

export interface Provider {
  id: string;
  name: string;
  avatar: string;
  banner: string;
  location: Localized;
  bio: Localized;
  rating: number;
  reviewCount: number;
  productCount: number;
  joinedYear: number;
}

export interface Product {
  id: string;
  slug: string;
  name: Localized;
  description: Localized;
  image: string;
  price: number;
  /** Present when the item is discounted (enables the "deal" badge). */
  originalPrice?: number;
  category: CategorySlug;
  providerId: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  date: string;
  text: Localized;
}

export type OrderStatus =
  | 'verified'
  | 'awaiting-payment'
  | 'completed'
  | 'confirmed'
  | 'rejected';

export type PaymentMethod = 'transfer' | 'cod';
export type DeliveryType = 'address' | 'meetup';

export interface OrderItem {
  productId: string;
  name: Localized;
  image: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  status: OrderStatus;
  provider: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  /* Set when the order is placed through checkout (UI-only). */
  paymentMethod?: PaymentMethod;
  deliveryType?: DeliveryType;
  deliveryAddress?: string;
  deliveryNotes?: string;
  deliveryContact?: string;
}

export interface Address {
  line1: Localized;
  city: Localized;
  phone: string;
}

export interface User {
  name: Localized;
  email: string;
  phone: string;
  avatar: string;
  address: Address;
  memberSince: number;
}
