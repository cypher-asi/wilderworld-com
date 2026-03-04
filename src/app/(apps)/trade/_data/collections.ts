import type { Rarity } from '@/app/_shared/ItemSelector';

export type { Rarity };

export interface ItemTrait {
  label: string;
  value: string;
  count: number;
  percent: string;
  floor: string;
}

export interface CollectionItem {
  id: string;
  name: string;
  tokenId: number;
  price: string;
  currency: string;
  rarity: Rarity;
  listed: boolean;
  lastSale?: string;
  bgColor: string;
  traits: ItemTrait[];
  owner: string;
  topOffer?: string;
  rarityRank: number;
}

export interface Collection {
  slug: string;
  name: string;
  creator: string;
  verified: boolean;
  floorPrice: string;
  currency: string;
  totalVolume: string;
  items: string;
  listed: string;
  bgColor: string;
}

export const collections: Collection[] = [
  {
    slug: 'wilder-wheels',
    name: 'Wilder Wheels',
    creator: 'WilderWorld',
    verified: true,
    floorPrice: '0.12',
    currency: 'ETH',
    totalVolume: '1,240 ETH',
    items: '5,000',
    listed: '4.1%',
    bgColor: '#1a1a1a',
  },
  {
    slug: 'wilder-cribs',
    name: 'Wilder Cribs',
    creator: 'WilderWorld',
    verified: true,
    floorPrice: '0.35',
    currency: 'ETH',
    totalVolume: '890.2 ETH',
    items: '3,500',
    listed: '6.7%',
    bgColor: '#1a1a1a',
  },
  {
    slug: 'the-del-mundos',
    name: 'The Del Mundos',
    creator: 'RayD3lMundo',
    verified: true,
    floorPrice: '0.0619',
    currency: 'ETH',
    totalVolume: '563.64 ETH',
    items: '10,000',
    listed: '8.2%',
    bgColor: '#1a1a1a',
  },
  {
    slug: 'wilder-kicks',
    name: 'Wilder Kicks',
    creator: 'WilderWorld',
    verified: true,
    floorPrice: '0.08',
    currency: 'ETH',
    totalVolume: '410.5 ETH',
    items: '8,000',
    listed: '3.5%',
    bgColor: '#1a1a1a',
  },
  {
    slug: 'pudgy-penguins',
    name: 'Pudgy Penguins',
    creator: 'PudgyPenguins',
    verified: true,
    floorPrice: '4.39',
    currency: 'ETH',
    totalVolume: '234,500 ETH',
    items: '8,888',
    listed: '5.2%',
    bgColor: '#1a1a1a',
  },
  {
    slug: 'moonbirds',
    name: 'Moonbirds',
    creator: 'PROOF',
    verified: true,
    floorPrice: '1.14',
    currency: 'ETH',
    totalVolume: '98,200 ETH',
    items: '10,000',
    listed: '7.1%',
    bgColor: '#1a1a1a',
  },
  {
    slug: 'bored-ape-yacht-club',
    name: 'Bored Ape Yacht Club',
    creator: 'YugaLabs',
    verified: true,
    floorPrice: '5.96',
    currency: 'ETH',
    totalVolume: '780,000 ETH',
    items: '10,000',
    listed: '2.8%',
    bgColor: '#1a1a1a',
  },
  {
    slug: 'wilder-beasts',
    name: 'Wilder Beasts',
    creator: 'WilderWorld',
    verified: true,
    floorPrice: '0.22',
    currency: 'ETH',
    totalVolume: '670 ETH',
    items: '4,200',
    listed: '5.9%',
    bgColor: '#1a1a1a',
  },
];

const rarities: Rarity[] = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'wild'];

const bgGradients = [
  'linear-gradient(135deg, #1a2a3a 0%, #0d1520 50%, #1a3a4a 100%)',
  'linear-gradient(135deg, #2d1a3d 0%, #140a1e 50%, #3d1a4a 100%)',
  'linear-gradient(135deg, #3d2a08 0%, #1a1200 50%, #3d3010 100%)',
  'linear-gradient(135deg, #1a1a3a 0%, #0d0d2d 50%, #20203d 100%)',
  'linear-gradient(135deg, #3a1a1a 0%, #2d0d0d 50%, #4a2020 100%)',
  'linear-gradient(135deg, #0a2a3a 0%, #051520 50%, #0a3a4a 100%)',
  'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 50%, #333 100%)',
  'linear-gradient(135deg, #1a3a2a 0%, #0d2d1a 50%, #203d2a 100%)',
];

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647;
  };
}

const traitDefs: { label: string; values: string[] }[] = [
  { label: 'Bonnet', values: ['Stock', 'Carbon', 'Chrome', 'Matte', 'Titanium'] },
  { label: 'Bull Bar', values: ['Stock', 'Reinforced', 'Spiked', 'None', 'Chrome'] },
  { label: 'Color', values: ['Transition', 'Midnight', 'Pearl', 'Neon', 'Shadow', 'Crimson'] },
  { label: 'Environment', values: ['Purple Studio', 'Neon City', 'Desert', 'Void', 'Garage', 'Skyline'] },
  { label: 'Headlight Color', values: ['Warm White', 'Ice Blue', 'Amber', 'Red', 'Green'] },
  { label: 'Wheels', values: ['Standard', 'Sport', 'Off-Road', 'Vintage', 'Cyber'] },
  { label: 'Exhaust', values: ['Single', 'Dual', 'Quad', 'None', 'Custom'] },
  { label: 'Body Kit', values: ['Stock', 'Aero', 'Wide Body', 'Minimal', 'Racing'] },
];

function generateTraits(rand: () => number, totalItems: number): ItemTrait[] {
  const numTraits = 5 + Math.floor(rand() * 4);
  const picked = new Set<number>();
  const traits: ItemTrait[] = [];

  while (traits.length < numTraits && picked.size < traitDefs.length) {
    const idx = Math.floor(rand() * traitDefs.length);
    if (picked.has(idx)) continue;
    picked.add(idx);
    const def = traitDefs[idx];
    const value = def.values[Math.floor(rand() * def.values.length)];
    const count = 100 + Math.floor(rand() * (totalItems * 0.8));
    const pct = ((count / totalItems) * 100).toFixed(0);
    const floor = (rand() * 0.12 + 0.01).toFixed(4);
    traits.push({ label: def.label, value, count, percent: `${pct}%`, floor });
  }

  return traits;
}

function generateOwner(rand: () => number): string {
  const hex = '0123456789abcdef';
  let addr = '0x';
  for (let j = 0; j < 4; j++) addr += hex[Math.floor(rand() * 16)];
  addr += '...';
  for (let j = 0; j < 4; j++) addr += hex[Math.floor(rand() * 16)];
  return addr;
}

function generateItems(collectionSlug: string, collectionName: string, count: number): CollectionItem[] {
  const rand = seededRandom(collectionSlug.length * 1337 + collectionSlug.charCodeAt(0) * 7);
  const items: CollectionItem[] = [];
  const totalItems = parseInt(
    (collections.find((c) => c.slug === collectionSlug)?.items ?? '5000').replace(/,/g, ''),
    10,
  );

  const prefixes = ['Model', 'Custom', 'Vintage', 'Neo', 'Prime', 'Shadow', 'Cyber', 'Midnight', 'Turbo', 'Hyper',
    'Void', 'Phantom', 'Blaze', 'Storm', 'Apex', 'Drift', 'Pulse', 'Arc', 'Nova', 'Flux'];
  const suffixes = ['Edition', 'Series', 'Mark', 'Type', 'Proto', 'Core', 'Gen', 'Line', 'Wave', 'Class'];

  for (let i = 0; i < count; i++) {
    const prefix = prefixes[Math.floor(rand() * prefixes.length)];
    const suffix = suffixes[Math.floor(rand() * suffixes.length)];
    const tokenId = 1000 + Math.floor(rand() * 9000);
    const rarity = rarities[Math.floor(rand() * rarities.length)];
    const listed = rand() > 0.3;
    const basePrice = rand() * 0.15 + 0.02;
    const price = listed ? basePrice.toFixed(4) : '';
    const hadSale = rand() > 0.4;
    const hasOffer = rand() > 0.5;

    items.push({
      id: `${collectionSlug}-${i}`,
      name: `${prefix} ${suffix}`,
      tokenId,
      price,
      currency: 'ETH',
      rarity,
      listed,
      lastSale: hadSale ? (basePrice * (0.8 + rand() * 0.4)).toFixed(4) : undefined,
      bgColor: bgGradients[Math.floor(rand() * bgGradients.length)],
      traits: generateTraits(rand, totalItems),
      owner: generateOwner(rand),
      topOffer: hasOffer ? (basePrice * (0.7 + rand() * 0.25)).toFixed(4) : undefined,
      rarityRank: 1 + Math.floor(rand() * totalItems),
    });
  }

  return items;
}

const itemCounts: Record<string, number> = {
  'wilder-wheels': 24,
  'wilder-cribs': 20,
  'the-del-mundos': 24,
  'wilder-kicks': 20,
  'pudgy-penguins': 24,
  'moonbirds': 20,
  'bored-ape-yacht-club': 24,
  'wilder-beasts': 20,
};

const itemsCache = new Map<string, CollectionItem[]>();

export function getCollectionItems(slug: string): CollectionItem[] {
  if (itemsCache.has(slug)) return itemsCache.get(slug)!;
  const col = collections.find((c) => c.slug === slug);
  if (!col) return [];
  const count = itemCounts[slug] ?? 20;
  const items = generateItems(slug, col.name, count);
  itemsCache.set(slug, items);
  return items;
}

export function getCollectionBySlug(slug: string): Collection | undefined {
  return collections.find((c) => c.slug === slug);
}
