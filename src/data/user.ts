import type { User } from './types';
import avatar from '../assets/shop/avatar-user.jpg';

export const currentUser: User = {
  name: { en: 'Noha Ragab', ar: 'نهى رجب' },
  email: 'noha@handmade.com',
  phone: '+20 100 123 4567',
  avatar,
  address: {
    line1: { en: '12 Nile View St., Maadi', ar: '١٢ شارع نايل فيو، المعادي' },
    city: { en: 'Cairo', ar: 'القاهرة' },
    phone: '+20 100 123 4567',
  },
  memberSince: 2023,
};

/** Seed items so Cart / Favourites are populated on first load. */
export const initialCartIds: Array<{ id: string; quantity: number }> = [
  { id: 'p-mug-ombre', quantity: 2 },
  { id: 'p-vase-stoneware', quantity: 1 },
];

export const initialFavouriteIds: string[] = ['p-earrings', 'p-basket', 'p-vase-blue'];
