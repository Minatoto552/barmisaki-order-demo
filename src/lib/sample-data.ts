import type { NormalCocktailProduct, Order, Product } from '../types';

const now = new Date().toISOString();
const base = { createdBy: 'sample', isAvailable: true, createdAt: now, updatedAt: now } as const;
/** JST date (YYYY-MM-DD) a number of days from today, so the sample limited items never expire. */
const jstDay = (days: number) => new Date(Date.now() + 9 * 3_600_000 + days * 86_400_000).toISOString().slice(0, 10);
const IMG = { normal: './normal-cocktail.svg', original: './original-cocktail.svg', food: './food.svg' };

export const builtInNormalCocktail: NormalCocktailProduct = {
  ...base, id: 'sample-normal', category: 'normal_cocktail', name: 'カラーツイン',
  imageUrl: IMG.normal, creatorName: 'BarMisaki',
};

export const sampleProducts: Product[] = [
  builtInNormalCocktail,
  {
    ...base, id: 'sample-limited-1', category: 'halloween', name: '雪明かりのホットワイン',
    imageUrl: IMG.original, creatorName: 'Mina', recipe: '赤ワイン 120ml\nシナモン・オレンジ・はちみつ',
    limitedFrom: jstDay(-7), limitedUntil: jstDay(30),
  },
  {
    ...base, id: 'sample-limited-2', category: 'halloween', name: '聖夜のいちごミルク',
    imageUrl: IMG.original, creatorName: 'Sora', recipe: 'いちごシロップ 30ml\nミルク 120ml',
    limitedFrom: jstDay(-3), limitedUntil: jstDay(14),
  },
  {
    ...base, id: 'sample-original', category: 'original_cocktail', name: '月灯りのクリームソーダ',
    imageUrl: IMG.original, recipe: 'ブルーシロップ 20ml\nソーダ 100ml\nバニラアイスと星形シュガーを添える', creatorName: 'Mina',
  },
  {
    ...base, id: 'sample-original-2', category: 'original_cocktail', name: '夜桜スプリッツァー',
    imageUrl: IMG.original, recipe: '白ワイン 60ml\n桜リキュール 15ml\nソーダ 60ml', creatorName: 'Rin',
  },
  { ...base, id: 'sample-juice', category: 'juice', name: '白桃ジュース', imageUrl: IMG.original, creatorName: 'BarMisaki' },
  { ...base, id: 'sample-juice-2', category: 'juice', name: 'アイスティー', imageUrl: IMG.original, creatorName: 'BarMisaki' },
  { ...base, id: 'sample-food', category: 'food', name: '森のクロワッサンサンド', imageUrl: IMG.food, creatorName: 'Cafe Staff' },
  { ...base, id: 'sample-food-2', category: 'food', name: 'チーズの盛り合わせ', imageUrl: IMG.food, creatorName: 'Cafe Staff' },
];

const minutesAgo = (m: number) => new Date(Date.now() - m * 60_000).toISOString();
const order = (n: number, product: Product, status: Order['status'], table: string, ago: number, extra: object = {}): Order => {
  const at = minutesAgo(ago);
  return {
    id: `sample-order-${n}`, receiptNumber: String(1000 + n), cartId: `sample-cart-${n}`, tableNumber: table,
    instance: n % 3 === 0 ? 'second' : 'first', productId: product.id, productName: product.name,
    productImageUrl: product.imageUrl, orderedBy: 'sample', ordererName: ['Mina', 'Sora', 'Rin'][n % 3],
    status, createdAt: at, updatedAt: at, category: product.category, ...extra,
  } as Order;
};

const [normal, limited1, limited2, original, original2, juice, , food] = sampleProducts;
const twin = { color1: 'blue', color2: 'white', carbonated: true, aphrodisiac: false };

/** Orders shown on first open, so the board and the ranking have something to display. */
export const sampleOrders: Order[] = [
  order(1, normal, 'pending', '3', 2, twin),
  order(2, limited1, 'pending', '5', 4, { recipe: '' }),
  order(3, food, 'pending', '1', 6),
  order(4, original, 'preparing', '2', 9, { recipe: '' }),
  order(5, limited2, 'preparing', '4', 11, { recipe: '' }),
  order(6, juice, 'completed', '6', 20),
  order(7, normal, 'completed', '2', 25, { ...twin, color1: 'red' }),
  order(8, limited1, 'completed', '7', 30, { recipe: '' }),
  order(9, original2, 'completed', '1', 35, { recipe: '' }),
  order(10, limited1, 'completed', '3', 40, { recipe: '' }),
];
