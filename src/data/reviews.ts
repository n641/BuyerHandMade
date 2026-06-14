import type { Review } from './types';

export const reviews: Review[] = [
  {
    id: 'r1',
    productId: 'p-mug-ombre',
    author: 'Mariam H.',
    rating: 5,
    date: '2026-05-12',
    text: {
      en: 'Even prettier in person. The glaze fades beautifully and it keeps tea warm for ages.',
      ar: 'أجمل على الطبيعة. التزجيج يتدرّج بشكل رائع ويحافظ على دفء الشاي طويلًا.',
    },
  },
  {
    id: 'r2',
    productId: 'p-mug-ombre',
    author: 'Omar S.',
    rating: 4,
    date: '2026-04-30',
    text: {
      en: 'Lovely mug, slightly smaller than I expected but great quality.',
      ar: 'كوب جميل، أصغر قليلًا مما توقعت لكن جودته ممتازة.',
    },
  },
  {
    id: 'r3',
    productId: 'p-mug-ombre',
    author: 'Layla A.',
    rating: 5,
    date: '2026-04-18',
    text: {
      en: 'My new favourite morning mug. Shipping was quick and packaging was thoughtful.',
      ar: 'أصبح كوبي المفضّل في الصباح. الشحن سريع والتغليف مدروس.',
    },
  },
  {
    id: 'r4',
    productId: 'p-vase-stoneware',
    author: 'Nour K.',
    rating: 5,
    date: '2026-05-02',
    text: {
      en: 'The matte finish feels wonderful. Looks like a gallery piece.',
      ar: 'اللمسة المطفية رائعة الملمس. تبدو كقطعة معرض فني.',
    },
  },
  {
    id: 'r5',
    productId: 'p-earrings',
    author: 'Hana M.',
    rating: 5,
    date: '2026-05-20',
    text: {
      en: 'So light to wear and the stones are a gorgeous colour.',
      ar: 'خفيفة جدًا عند الارتداء ولون الأحجار خلّاب.',
    },
  },
  {
    id: 'r6',
    productId: 'p-beanie',
    author: 'Youssef T.',
    rating: 4,
    date: '2026-03-28',
    text: {
      en: 'Warm and well made. The colour is exactly as pictured.',
      ar: 'دافئة ومصنوعة بإتقان. اللون مطابق تمامًا للصورة.',
    },
  },
];

export const getReviewsByProduct = (productId: string) =>
  reviews.filter((r) => r.productId === productId);
