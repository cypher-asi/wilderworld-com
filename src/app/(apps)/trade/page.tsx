'use client';

import { TrendingPanel } from './_components/TrendingPanel';
import { FeaturedDropsBanner } from './_components/FeaturedDropsBanner';
import { CollectionCard } from './_components/CollectionCard';
import type { CollectionCardProps } from './_components/CollectionCard';
import styles from './page.module.css';

const collections: CollectionCardProps[] = [
  {
    name: 'Wilder Wheels',
    creator: 'WilderWorld',
    verified: true,
    floorPrice: '0.12',
    currency: 'ETH',
    totalVolume: '1,240 ETH',
    items: '5,000',
    bgColor: '#1a1a1a',
  },
  {
    name: 'Wilder Cribs',
    creator: 'WilderWorld',
    verified: true,
    floorPrice: '0.35',
    currency: 'ETH',
    totalVolume: '890.2 ETH',
    items: '3,500',
    bgColor: '#1a1a1a',
  },
  {
    name: 'The Del Mundos',
    creator: 'RayD3lMundo',
    verified: true,
    floorPrice: '0.0619',
    currency: 'ETH',
    totalVolume: '563.64 ETH',
    items: '10,000',
    bgColor: '#1a1a1a',
  },
  {
    name: 'Wilder Kicks',
    creator: 'WilderWorld',
    verified: true,
    floorPrice: '0.08',
    currency: 'ETH',
    totalVolume: '410.5 ETH',
    items: '8,000',
    bgColor: '#1a1a1a',
  },
  {
    name: 'Pudgy Penguins',
    creator: 'PudgyPenguins',
    verified: true,
    floorPrice: '4.39',
    currency: 'ETH',
    totalVolume: '234,500 ETH',
    items: '8,888',
    bgColor: '#1a1a1a',
  },
  {
    name: 'Moonbirds',
    creator: 'PROOF',
    verified: true,
    floorPrice: '1.14',
    currency: 'ETH',
    totalVolume: '98,200 ETH',
    items: '10,000',
    bgColor: '#1a1a1a',
  },
  {
    name: 'Bored Ape Yacht Club',
    creator: 'YugaLabs',
    verified: true,
    floorPrice: '5.96',
    currency: 'ETH',
    totalVolume: '780,000 ETH',
    items: '10,000',
    bgColor: '#1a1a1a',
  },
  {
    name: 'Wilder Beasts',
    creator: 'WilderWorld',
    verified: true,
    floorPrice: '0.22',
    currency: 'ETH',
    totalVolume: '670 ETH',
    items: '4,200',
    bgColor: '#1a1a1a',
  },
];

export default function TradePage() {
  return (
    <div className={styles.page}>
      <TrendingPanel />
      <div className={styles.content}>
        <FeaturedDropsBanner />
        <section className={styles.collectionsSection}>
          <h2 className={styles.sectionTitle}>Collections</h2>
          <div className={styles.collectionsGrid}>
            {collections.map((col) => (
              <CollectionCard key={col.name} {...col} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
