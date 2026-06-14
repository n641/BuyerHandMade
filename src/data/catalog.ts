import type { Category, Product, Provider } from './types';

import candles from '../assets/shop/product-candles.jpg';
import earrings from '../assets/shop/product-earrings.jpg';
import basket from '../assets/shop/product-basket.jpg';
import vaseStoneware from '../assets/shop/product-vase-stoneware.jpg';
import mugOmbre from '../assets/shop/product-mug-ombre.jpg';
import vaseBlue from '../assets/shop/product-vase-blue.jpg';
import vaseFluted from '../assets/shop/product-vase-fluted.jpg';
import beanie from '../assets/shop/product-beanie.jpg';
import coasters from '../assets/shop/product-coasters.jpg';
import wallet from '../assets/shop/product-wallet.jpg';
import bowl from '../assets/shop/product-bowl.jpg';
import mask from '../assets/shop/product-mask.jpg';
import storefrontBanner from '../assets/shop/storefront-banner.jpg';
import lifestyle from '../assets/shop/lifestyle-pottery.jpg';
import logoSunSea from '../assets/shop/logo-sun-sea.jpg';
import logoHeritage from '../assets/shop/logo-heritage-hands.jpg';
import logoNile from '../assets/shop/logo-nile-weavers.jpg';
import logoGreenEarth from '../assets/shop/logo-green-earth.jpg';

export const categories: Category[] = [
  { slug: 'ceramics', icon: 'package', productCount: 24 },
  { slug: 'jewelry', icon: 'sparkles', productCount: 12 },
  { slug: 'home-living', icon: 'home', productCount: 18 },
  { slug: 'textiles', icon: 'grid', productCount: 9 },
  { slug: 'leather', icon: 'store', productCount: 7 },
  { slug: 'woodwork', icon: 'brush', productCount: 5 },
  { slug: 'candles', icon: 'sparkles', productCount: 6 },
];

export const providers: Provider[] = [
  {
    id: 'clay-co',
    name: 'Clay & Co.',
    avatar: logoSunSea,
    banner: storefrontBanner,
    location: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
    bio: {
      en: 'A small ceramics studio shaping everyday pieces on the wheel, one batch at a time.',
      ar: 'استوديو خزف صغير يشكّل قطعًا يومية على العجلة، دفعةً تلو الأخرى.',
    },
    rating: 4.8,
    reviewCount: 214,
    productCount: 26,
    joinedYear: 2021,
  },
  {
    id: 'luna',
    name: 'Luna Handmade',
    avatar: logoHeritage,
    banner: storefrontBanner,
    location: { en: 'Alexandria, Egypt', ar: 'الإسكندرية، مصر' },
    bio: {
      en: 'Hand-set jewelry and leather goods made with natural stones and full-grain hides.',
      ar: 'مجوهرات ومصنوعات جلدية يدوية من أحجار طبيعية وجلود طبيعية فاخرة.',
    },
    rating: 4.9,
    reviewCount: 168,
    productCount: 19,
    joinedYear: 2020,
  },
  {
    id: 'woven',
    name: 'Woven Stories',
    avatar: logoNile,
    banner: storefrontBanner,
    location: { en: 'Fayoum, Egypt', ar: 'الفيوم، مصر' },
    bio: {
      en: 'Naturally dyed textiles and hand-woven baskets from a women-led craft collective.',
      ar: 'منسوجات مصبوغة طبيعيًا وسلال منسوجة يدويًا من تعاونية حرفية تقودها نساء.',
    },
    rating: 4.7,
    reviewCount: 96,
    productCount: 14,
    joinedYear: 2022,
  },
  {
    id: 'terra',
    name: 'Terra Studio',
    avatar: logoGreenEarth,
    banner: storefrontBanner,
    location: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
    bio: {
      en: 'Maker of warm home objects — candles, carved wood, and quiet ceramics.',
      ar: 'صانع لمقتنيات منزلية دافئة — شموع وخشب محفور وخزف هادئ.',
    },
    rating: 4.6,
    reviewCount: 73,
    productCount: 11,
    joinedYear: 2023,
  },
];

export const products: Product[] = [
  {
    id: 'p-candles',
    slug: 'soy-candle-set',
    name: { en: 'Hand-poured Soy Candle Set', ar: 'طقم شموع الصويا المسكوبة يدويًا' },
    description: {
      en: 'A trio of amber-jar soy candles scented with sandalwood, fig, and sea salt.',
      ar: 'ثلاثية من شموع الصويا في برطمانات كهرمانية بروائح الصندل والتين وملح البحر.',
    },
    image: candles,
    price: 320,
    category: 'candles',
    providerId: 'terra',
    rating: 4.8,
    reviewCount: 64,
    inStock: true,
  },
  {
    id: 'p-earrings',
    slug: 'turquoise-drop-earrings',
    name: { en: 'Turquoise Drop Earrings', ar: 'أقراط الفيروز المتدلية' },
    description: {
      en: 'Raw turquoise nuggets wire-wrapped on 18k gold-filled hooks.',
      ar: 'قطع فيروز خام ملفوفة بالأسلاك على خطافات مطلية بالذهب عيار ١٨.',
    },
    image: earrings,
    price: 450,
    category: 'jewelry',
    providerId: 'luna',
    rating: 4.9,
    reviewCount: 41,
    inStock: true,
  },
  {
    id: 'p-basket',
    slug: 'woven-seagrass-basket',
    name: { en: 'Woven Seagrass Basket', ar: 'سلة السيجراس المنسوجة' },
    description: {
      en: 'A sturdy hand-woven seagrass basket with a soft teal zigzag motif.',
      ar: 'سلة متينة منسوجة يدويًا من السيجراس بزخرفة متعرجة بلون أزرق مخضر هادئ.',
    },
    image: basket,
    price: 580,
    category: 'home-living',
    providerId: 'woven',
    rating: 4.7,
    reviewCount: 28,
    inStock: true,
  },
  {
    id: 'p-vase-stoneware',
    slug: 'rustic-stoneware-vase',
    name: { en: 'Rustic Stoneware Vase', ar: 'مزهرية حجرية ريفية' },
    description: {
      en: 'A speckled stoneware vase with a tactile matte finish and gentle silhouette.',
      ar: 'مزهرية من الخزف الحجري المنقّط بلمسة مطفية ملمسية وخطوط ناعمة.',
    },
    image: vaseStoneware,
    price: 390,
    originalPrice: 520,
    category: 'ceramics',
    providerId: 'clay-co',
    rating: 4.6,
    reviewCount: 52,
    inStock: true,
  },
  {
    id: 'p-mug-ombre',
    slug: 'sunset-ombre-mug',
    name: { en: 'Sunset Ombre Mug', ar: 'كوب تدرّج الغروب' },
    description: {
      en: 'A roomy mug glazed in a warm cream-to-coral fade that warms any morning.',
      ar: 'كوب واسع مزجّج بتدرّج دافئ من الكريمي إلى المرجاني يضفي دفئًا على صباحك.',
    },
    image: mugOmbre,
    price: 180,
    category: 'ceramics',
    providerId: 'clay-co',
    rating: 4.8,
    reviewCount: 90,
    inStock: true,
  },
  {
    id: 'p-vase-blue',
    slug: 'coastal-ruffle-vase',
    name: { en: 'Coastal Ruffle Vase', ar: 'مزهرية ساحلية مكشكشة' },
    description: {
      en: 'A glossy ocean-blue vase with a hand-pinched ruffled rim.',
      ar: 'مزهرية لامعة بلون أزرق محيطي بحافة مكشكشة مشكّلة يدويًا.',
    },
    image: vaseBlue,
    price: 640,
    category: 'ceramics',
    providerId: 'clay-co',
    rating: 4.7,
    reviewCount: 33,
    inStock: true,
  },
  {
    id: 'p-vase-fluted',
    slug: 'fluted-cream-vase',
    name: { en: 'Fluted Cream Vase', ar: 'مزهرية كريمية مضلّعة' },
    description: {
      en: 'A tall fluted vase in soft cream — sculptural light and shadow on a shelf.',
      ar: 'مزهرية طويلة مضلّعة بلون كريمي ناعم — نحتٌ من الضوء والظل على رفّك.',
    },
    image: vaseFluted,
    price: 470,
    category: 'ceramics',
    providerId: 'terra',
    rating: 4.5,
    reviewCount: 19,
    inStock: true,
  },
  {
    id: 'p-beanie',
    slug: 'chunky-knit-beanie',
    name: { en: 'Chunky Knit Beanie', ar: 'قبعة صوف محبوكة' },
    description: {
      en: 'A cosy hand-knit beanie in burnt amber, made with soft merino wool.',
      ar: 'قبعة محبوكة يدويًا ودافئة بلون كهرماني محروق من صوف الميرينو الناعم.',
    },
    image: beanie,
    price: 250,
    originalPrice: 300,
    category: 'textiles',
    providerId: 'woven',
    rating: 4.8,
    reviewCount: 47,
    inStock: true,
  },
  {
    id: 'p-coasters',
    slug: 'painted-ceramic-coasters',
    name: { en: 'Painted Ceramic Coasters (Set of 4)', ar: 'حوامل أكواب خزفية مرسومة (طقم ٤)' },
    description: {
      en: 'Four hand-painted ceramic coasters in a blue-and-gold Mediterranean tile motif.',
      ar: 'أربعة حوامل أكواب خزفية مرسومة يدويًا بزخرفة بلاط متوسطية بالأزرق والذهبي.',
    },
    image: coasters,
    price: 220,
    category: 'home-living',
    providerId: 'terra',
    rating: 4.6,
    reviewCount: 22,
    inStock: true,
  },
  {
    id: 'p-wallet',
    slug: 'tooled-leather-wallet',
    name: { en: 'Tooled Leather Wallet', ar: 'محفظة جلدية منقوشة' },
    description: {
      en: 'A full-grain leather wallet, hand-tooled with a floral relief and waxed stitching.',
      ar: 'محفظة من الجلد الطبيعي الكامل، منقوشة يدويًا بنقش زهري وخياطة مشمّعة.',
    },
    image: wallet,
    price: 690,
    category: 'leather',
    providerId: 'luna',
    rating: 4.9,
    reviewCount: 38,
    inStock: false,
  },
  {
    id: 'p-bowl',
    slug: 'scalloped-glaze-bowl',
    name: { en: 'Scalloped Glaze Bowl', ar: 'وعاء مزجّج بحواف مموّجة' },
    description: {
      en: 'A small teal serving bowl with a scalloped edge and a deep glossy glaze.',
      ar: 'وعاء تقديم صغير بلون أزرق مخضر بحافة مموّجة وتزجيج لامع عميق.',
    },
    image: bowl,
    price: 290,
    category: 'ceramics',
    providerId: 'clay-co',
    rating: 4.7,
    reviewCount: 26,
    inStock: true,
  },
  {
    id: 'p-mask',
    slug: 'carved-wooden-mask',
    name: { en: 'Carved Wooden Mask', ar: 'قناع خشبي محفور' },
    description: {
      en: 'A statement lioness mask hand-carved from a single block of warm hardwood.',
      ar: 'قناع لبؤة مميّز محفور يدويًا من كتلة واحدة من الخشب الصلب الدافئ.',
    },
    image: mask,
    price: 850,
    category: 'woodwork',
    providerId: 'terra',
    rating: 4.8,
    reviewCount: 15,
    inStock: true,
  },
];

/* ---- selectors (single source of truth for every screen) ---- */
export const getProduct = (id: string) => products.find((p) => p.id === id);
export const getProviderById = (id: string) => providers.find((p) => p.id === id);
export const getProductsByCategory = (slug: string) =>
  products.filter((p) => p.category === slug);
export const getProductsByProvider = (id: string) =>
  products.filter((p) => p.providerId === id);
export const getDeals = () => products.filter((p) => p.originalPrice != null);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export const lifestyleImage = lifestyle;
