'use client';

import { TrendingPanel } from './_components/TrendingPanel';
import { FeaturedDropsBanner } from './_components/FeaturedDropsBanner';
import { CollectionCard } from './_components/CollectionCard';
import { collections } from './_data/collections';
import styles from './page.module.css';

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
              <CollectionCard
                key={col.slug}
                slug={col.slug}
                name={col.name}
                creator={col.creator}
                verified={col.verified}
                floorPrice={col.floorPrice}
                currency={col.currency}
                totalVolume={col.totalVolume}
                items={col.items}
                bgColor={col.bgColor}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
