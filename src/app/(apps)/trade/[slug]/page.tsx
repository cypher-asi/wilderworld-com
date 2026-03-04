'use client';

import { useMemo, useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, BadgeCheck } from 'lucide-react';
import { ItemSelector } from '@/app/_shared/ItemSelector';
import type { Rarity } from '@/app/_shared/ItemSelector';
import { getCollectionBySlug, getCollectionItems } from '../_data/collections';
import { FilterBar } from './_components/FilterBar';
import type { ViewMode } from './_components/FilterBar';
import { ItemCard } from './_components/ItemCard';
import { ItemGalleryModal } from './_components/ItemGalleryModal';
import styles from './page.module.css';

type StatusFilter = 'all' | 'listed' | 'not-listed';
type SortOption = 'price-asc' | 'price-desc';

interface PriceItem {
  listed: boolean;
  price: string;
  currency: string;
  lastSale?: string;
}

function CardPriceDisplay({ item }: { item: PriceItem }) {
  if (item.listed && item.price) {
    return (
      <span className={styles.cardPrice}>
        {item.price} <span className={styles.cardCurrency}>{item.currency}</span>
      </span>
    );
  }
  if (item.lastSale) {
    return (
      <span className={styles.cardLastSale}>
        Last {item.lastSale} {item.currency}
      </span>
    );
  }
  return <span className={styles.cardNotListed}>--</span>;
}

export default function CollectionPage() {
  const params = useParams<{ slug: string }>();
  const collection = getCollectionBySlug(params.slug);

  const [status, setStatus] = useState<StatusFilter>('all');
  const [rarity, setRarity] = useState<Rarity | 'all'>('all');
  const [sort, setSort] = useState<SortOption>('price-asc');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (!collection) {
    notFound();
  }

  const allItems = getCollectionItems(params.slug);

  const filtered = useMemo(() => {
    let result = allItems;

    if (status === 'listed') result = result.filter((i) => i.listed);
    else if (status === 'not-listed') result = result.filter((i) => !i.listed);

    if (rarity !== 'all') result = result.filter((i) => i.rarity === rarity);

    result = [...result].sort((a, b) => {
      const pa = a.listed ? parseFloat(a.price) : Infinity;
      const pb = b.listed ? parseFloat(b.price) : Infinity;
      return sort === 'price-asc' ? pa - pb : pb - pa;
    });

    return result;
  }, [allItems, status, rarity, sort]);

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <header className={styles.header}>
          <Link href="/trade" className={styles.backLink}>
            <ArrowLeft size={14} />
            <span>Collections</span>
          </Link>

          <div className={styles.titleRow}>
            <h1 className={styles.title}>
              {collection.name}
              {collection.verified && <BadgeCheck size={16} className={styles.verified} />}
            </h1>
            <span className={styles.creator}>by {collection.creator}</span>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Floor Price</span>
              <span className={styles.statValue}>{collection.floorPrice} {collection.currency}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Total Volume</span>
              <span className={styles.statValue}>{collection.totalVolume}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Items</span>
              <span className={styles.statValue}>{collection.items}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Listed</span>
              <span className={styles.statValue}>{collection.listed}</span>
            </div>
          </div>
        </header>

        <FilterBar
          status={status}
          rarity={rarity}
          sort={sort}
          viewMode={viewMode}
          onStatusChange={setStatus}
          onRarityChange={setRarity}
          onSortChange={setSort}
          onViewModeChange={setViewMode}
          resultCount={filtered.length}
        />

        {viewMode === 'table' && filtered.length > 0 && (
          <div className={styles.tableHeader}>
            <span />
            <span>Name</span>
            <span>Token ID</span>
            <span>Rarity</span>
            <span className={styles.tableHeaderRight}>Price</span>
            <span className={styles.tableHeaderRight}>Status</span>
          </div>
        )}

        {viewMode === 'table' ? (
          <div className={styles.gridTable}>
            {filtered.map((item, i) => (
              <ItemCard
                key={item.id}
                name={item.name}
                tokenId={item.tokenId}
                price={item.price}
                currency={item.currency}
                rarity={item.rarity}
                listed={item.listed}
                lastSale={item.lastSale}
                bgColor={item.bgColor}
                variant="row"
                onClick={() => setSelectedIndex(i)}
              />
            ))}
          </div>
        ) : (
          <ItemSelector
            items={filtered}
            variant="card"
            className={viewMode === 'large-grid' ? styles.gridLarge : styles.gridSmall}
            onSelect={(item) => {
              const idx = filtered.findIndex((i) => i.id === item.id);
              if (idx !== -1) setSelectedIndex(idx);
            }}
            renderMeta={(item) => (
              <>
                <div className={styles.cardTitleRow}>
                  <span className={styles.cardItemName}>{item.name}</span>
                  <span className={styles.cardTokenId}>#{item.tokenId}</span>
                </div>
                <CardPriceDisplay item={item} />
              </>
            )}
          />
        )}

        {filtered.length === 0 && (
          <div className={styles.empty}>
            No items match the current filters.
          </div>
        )}
      </div>

      {selectedIndex !== null && (
        <ItemGalleryModal
          items={filtered}
          selectedIndex={selectedIndex}
          collection={collection}
          onClose={() => setSelectedIndex(null)}
          onNavigate={setSelectedIndex}
        />
      )}
    </div>
  );
}
