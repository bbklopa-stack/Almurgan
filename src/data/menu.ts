export type ToppingId =
  | 'lobster'
  | 'scallop'
  | 'caviar'
  | 'prawns'
  | 'octopus'
  | 'yuzu';

export interface SeafoodDish {
  id: string;
  number: string;
  category: string;
  name: string;
  titleLineOne: string;
  titleLineTwo: string;
  subtitle: string;
  description: string;
  price: number;
  image: string;
  /** Exact scale required to crop cleanly to the circular porcelain rim */
  cropScale: string;
  /** Optional fine-tuning object-position for exact center */
  objectPosition?: string;
  prepMinutes: number;
  ingredients: string[];
  tasteProfile: Array<{ label: string; level: number }>;
}

export interface SeafoodTopping {
  id: ToppingId;
  name: string;
  shortNote: string;
  price: number;
  side: 'left' | 'right';
  /** Percentage placement inside the circular bowl canvas */
  x: number;
  y: number;
  rotation: number;
  widthPercent: number;
  zIndex: number;
}

export interface CartItem {
  cartId: string;
  name: string;
  subtitle: string;
  price: number;
  quantity: number;
  image: string;
  cropScale: string;
  isCustom?: boolean;
  toppings?: Array<{ id: ToppingId; name: string; price: number }>;
}

export const ASSETS = {
  lobsterSaffron: '/src/assets/images/hero_lobster_saffron_1798284857486.jpg',
  squidInk: '/src/assets/images/hero_squid_ink_1798284857809.jpg',
  scallopButter: '/src/assets/images/hero_scallop_butter_1798284856546.jpg',
  builderBase: '/src/assets/images/builder_base_dish_1798284857690.jpg',
  coastalWaves: '/src/assets/images/seafood_coastal_hero_art_1798284858120.jpg',
  diningSalon: '/src/assets/images/visit_dining_salon_1798284858441.jpg',
} as const;

export const SIGNATURE_DISHES: SeafoodDish[] = [
  {
    id: 'lobster-saffron',
    number: '01',
    category: 'Rich & warm',
    name: 'Saffron Lobster',
    titleLineOne: 'Saffron',
    titleLineTwo: 'Lobster',
    subtitle: 'Butter-poached lobster tail over golden saffron bisque risotto',
    description:
      'Slow-simmered lobster bisque infused with Persian saffron threads, folded into silky pearl Arborio rice and crowned with glazed lobster tail and fresh sea fennel.',
    price: 285,
    image: ASSETS.lobsterSaffron,
    cropScale: 'scale-[1.34]',
    objectPosition: 'center center',
    prepMinutes: 22,
    ingredients: ['Lobster tail', 'Persian saffron', 'Pearl Arborio rice', 'Cultured butter', 'Sea fennel'],
    tasteProfile: [
      { label: 'Richness', level: 92 },
      { label: 'Spice aroma', level: 74 },
      { label: 'Citrus brightness', level: 48 },
    ],
  },
  {
    id: 'squid-ink',
    number: '02',
    category: 'Deep & smoky',
    name: 'Squid Ink',
    titleLineOne: 'Squid Ink',
    titleLineTwo: 'Risotto',
    subtitle: 'Midnight cuttlefish ink risotto with charred octopus & preserved lemon',
    description:
      'Velvety Italian risotto steeped in natural cuttlefish ink, topped with charcoal-kissed octopus, delicate sea urchin notes, wild sea herbs, and edible gold leaf.',
    price: 245,
    image: ASSETS.squidInk,
    cropScale: 'scale-[1.42]',
    objectPosition: 'center 50%',
    prepMinutes: 25,
    ingredients: ['Cuttlefish ink', 'Charred octopus', 'Preserved lemon', 'Sea urchin', 'Gold leaf'],
    tasteProfile: [
      { label: 'Richness', level: 88 },
      { label: 'Smokiness', level: 82 },
      { label: 'Citrus brightness', level: 62 },
    ],
  },
  {
    id: 'scallop-butter',
    number: '03',
    category: 'Silky & bright',
    name: 'Seared Scallops',
    titleLineOne: 'Seared',
    titleLineTwo: 'Scallops',
    subtitle: 'Caramelized sea scallops in citrus beurre blanc with Ossetra caviar',
    description:
      'Golden-seared Atlantic sea scallops nestled in velvety champagne-citrus beurre blanc and pearl fregola, finished with Ossetra caviar, crisp samphire, and herb oil.',
    price: 265,
    image: ASSETS.scallopButter,
    cropScale: 'scale-[1.42]',
    objectPosition: 'center 50%',
    prepMinutes: 18,
    ingredients: ['Sea scallops', 'Ossetra caviar', 'Pearl fregola', 'Sea samphire', 'Herb oil'],
    tasteProfile: [
      { label: 'Delicate texture', level: 95 },
      { label: 'Citrus brightness', level: 80 },
      { label: 'Spice aroma', level: 42 },
    ],
  },
];

export const BUILDER_BASE = {
  id: 'saffron-base',
  name: 'Saffron Arborio & seafood broth',
  shortLabel: 'Saffron base',
  price: 185,
  image: ASSETS.builderBase,
  cropScale: 'scale-[1.46]',
};

export const TOPPINGS: SeafoodTopping[] = [
  {
    id: 'lobster',
    name: 'Lobster tail',
    shortNote: 'Poached in golden butter',
    price: 95,
    side: 'left',
    x: 52,
    y: 44,
    rotation: -18,
    widthPercent: 40,
    zIndex: 20,
  },
  {
    id: 'scallop',
    name: 'Sea scallops',
    shortNote: 'Caramelized pan-sear',
    price: 68,
    side: 'left',
    x: 34,
    y: 59,
    rotation: 8,
    widthPercent: 25,
    zIndex: 22,
  },
  {
    id: 'caviar',
    name: 'Ossetra caviar',
    shortNote: 'Luminous roe quenelle',
    price: 110,
    side: 'left',
    x: 54,
    y: 66,
    rotation: -12,
    widthPercent: 24,
    zIndex: 26,
  },
  {
    id: 'prawns',
    name: 'King prawns',
    shortNote: 'Grilled garlic & herbs',
    price: 54,
    side: 'right',
    x: 68,
    y: 52,
    rotation: 28,
    widthPercent: 27,
    zIndex: 21,
  },
  {
    id: 'octopus',
    name: 'Charred octopus',
    shortNote: 'Slow-braised & flame-kissed',
    price: 62,
    side: 'right',
    x: 38,
    y: 35,
    rotation: -12,
    widthPercent: 28,
    zIndex: 19,
  },
  {
    id: 'yuzu',
    name: 'Yuzu & dill',
    shortNote: 'Bright citrus pearls',
    price: 28,
    side: 'right',
    x: 57,
    y: 33,
    rotation: 10,
    widthPercent: 25,
    zIndex: 28,
  },
];

export const RESTAURANT_INFO = {
  brand: 'Murjan',
  englishMark: 'MURJAN',
  city: 'Jeddah',
  district: 'Obhur Waterfront',
  fullAddress: 'Corniche Road, Obhur Waterfront, Jeddah',
  hours: 'Daily, 1:00 PM – 12:30 AM',
  phone: '+966 12 640 8821',
  freeDeliveryThreshold: 400,
};

export function formatPrice(amount: number): string {
  return `SAR ${amount.toLocaleString('en-US')}`;
}

export function formatExtrasCount(count: number): string {
  if (count === 0) return '';
  return `${count} ${count === 1 ? 'extra' : 'extras'}`;
}
