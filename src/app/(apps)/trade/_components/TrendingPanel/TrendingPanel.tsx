'use client';

import { useState } from 'react';
import { BadgeCheck } from 'lucide-react';
import styles from './TrendingPanel.module.css';

type TabId = 'nfts' | 'tokens';
type TimePeriod = '1d' | '7d' | '30d';

interface TrendingCollection {
  name: string;
  imageUrl: string;
  verified: boolean;
  floorPrice: string;
  currency: string;
  change: number;
}

const trendingCollections: TrendingCollection[] = [
  { name: 'The Nibbles', imageUrl: '', verified: true, floorPrice: '0.04', currency: 'ETH', change: 0 },
  { name: 'Courtyard.io', imageUrl: '', verified: true, floorPrice: '2.75', currency: 'USDC', change: -4.9 },
  { name: 'Pudgy Penguins', imageUrl: '', verified: true, floorPrice: '4.39', currency: 'ETH', change: -2.4 },
  { name: 'Moonbirds', imageUrl: '', verified: true, floorPrice: '1.14', currency: 'ETH', change: 15.2 },
  { name: 'The Warplets', imageUrl: '', verified: true, floorPrice: '< 0.01', currency: 'ETH', change: -8.9 },
  { name: 'Bored Ape Yacht Club', imageUrl: '', verified: true, floorPrice: '5.96', currency: 'ETH', change: 1.6 },
  { name: 'Good Vibes Club', imageUrl: '', verified: true, floorPrice: '0.75', currency: 'ETH', change: -3.3 },
  { name: 'Hypurr', imageUrl: '', verified: true, floorPrice: '455.00', currency: 'HYPE', change: -0.9 },
  { name: 'death and taxes', imageUrl: '', verified: true, floorPrice: '0.04', currency: 'ETH', change: -1.4 },
  { name: 'Mutant Ape Yacht Club', imageUrl: '', verified: true, floorPrice: '0.88', currency: 'ETH', change: -1.3 },
  { name: 'Lil Pudgys', imageUrl: '', verified: true, floorPrice: '0.51', currency: 'ETH', change: -0.5 },
  { name: 'Fidenza', imageUrl: '', verified: true, floorPrice: '17.68', currency: 'ETH', change: 4.6 },
];

const tabs: { id: TabId; label: string }[] = [
  { id: 'nfts', label: 'NFTs' },
  { id: 'tokens', label: 'Tokens' },
];

const periods: TimePeriod[] = ['1d', '7d', '30d'];

function CollectionAvatar({ name }: { name: string }) {
  const hue = name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360;
  return (
    <div
      className={styles.avatar}
      style={{ background: `hsl(${hue}, 40%, 30%)` }}
      aria-hidden="true"
    >
      <span className={styles.avatarLetter}>{name[0]}</span>
    </div>
  );
}

export function TrendingPanel() {
  const [activeTab, setActiveTab] = useState<TabId>('nfts');
  const [period, setPeriod] = useState<TimePeriod>('1d');

  return (
    <aside className={styles.panel} aria-label="Trending collections">
      <div className={styles.header}>
        <div className={styles.tabs} role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className={styles.periodGroup}>
          {periods.map((p) => (
            <button
              key={p}
              type="button"
              className={`${styles.periodButton} ${period === p ? styles.periodActive : ''}`}
              onClick={() => setPeriod(p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.columnLabels}>
        <span>COLLECTION</span>
        <span>FLOOR</span>
      </div>

      <ul className={styles.list}>
        {trendingCollections.map((col) => (
          <li key={col.name} className={styles.row}>
            <div className={styles.collectionInfo}>
              <CollectionAvatar name={col.name} />
              <span className={styles.collectionName}>
                {col.name}
                {col.verified && (
                  <BadgeCheck size={12} className={styles.verifiedBadge} />
                )}
              </span>
            </div>
            <div className={styles.priceInfo}>
              <span className={styles.floorPrice}>
                {col.floorPrice} <span className={styles.currency}>{col.currency}</span>
              </span>
              <span
                className={`${styles.change} ${
                  col.change > 0 ? styles.changeUp : col.change < 0 ? styles.changeDown : ''
                }`}
              >
                {col.change > 0 ? '+' : ''}
                {col.change}%
              </span>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
