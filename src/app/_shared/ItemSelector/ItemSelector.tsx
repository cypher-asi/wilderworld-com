'use client';

import type { ReactNode } from 'react';
import styles from './ItemSelector.module.css';

export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'wild';

export interface SelectableItem {
  id: string;
  name: string;
  rarity: Rarity;
  bgColor: string;
}

export type ItemSelectorVariant = 'slot' | 'card';

export const RARITY_LABELS: Record<Rarity, string> = {
  common: 'Common',
  uncommon: 'Uncommon',
  rare: 'Rare',
  epic: 'Epic',
  legendary: 'Legendary',
  wild: 'Wild',
};

export const RARITY_COLORS: Record<Rarity, string> = {
  common: '#FFFFFF',
  uncommon: '#FFE600',
  rare: '#7DD3FC',
  epic: '#2EE8A5',
  legendary: '#FF2ECB',
  wild: '#FF5531',
};

interface ItemSelectorProps<T extends SelectableItem> {
  items: T[];
  selectedId?: string | null;
  onSelect?: (item: T) => void;
  variant?: ItemSelectorVariant;
  emptySlots?: number;
  renderItem?: (item: T, selected: boolean) => ReactNode;
  renderThumbnail?: (item: T, selected: boolean) => ReactNode;
  renderMeta?: (item: T) => ReactNode;
  renderOverlay?: (item: T, selected: boolean) => ReactNode;
  getItemClassName?: (item: T) => string;
  className?: string;
}

const rarityClass: Record<Rarity, string> = {
  common: styles.rarityCommon,
  uncommon: styles.rarityUncommon,
  rare: styles.rarityRare,
  epic: styles.rarityEpic,
  legendary: styles.rarityLegendary,
  wild: styles.rarityWild,
};

export function getRarityClass(rarity: Rarity): string {
  return rarityClass[rarity];
}

function DefaultSlotContent<T extends SelectableItem>({ item }: { item: T }) {
  return (
    <div className={styles.slotThumbnail}>
      <span className={styles.thumbLabel}>{item.name[0]}</span>
    </div>
  );
}

function DefaultCardContent<T extends SelectableItem>({
  item,
  renderMeta,
}: {
  item: T;
  renderMeta?: (item: T) => ReactNode;
}) {
  return (
    <>
      <div className={styles.cardThumbnail} style={{ background: item.bgColor }}>
        <span className={styles.cardThumbLabel}>{item.name[0]}</span>
      </div>
      <div className={styles.cardBody}>
        {renderMeta ? renderMeta(item) : <span className={styles.cardName}>{item.name}</span>}
      </div>
    </>
  );
}

export function ItemSelector<T extends SelectableItem>({
  items,
  selectedId,
  onSelect,
  variant = 'slot',
  emptySlots = 0,
  renderItem,
  renderThumbnail,
  renderMeta,
  renderOverlay,
  getItemClassName,
  className,
}: ItemSelectorProps<T>) {
  const isCard = variant === 'card';
  const defaultGridClass = isCard ? styles.gridCard : styles.gridSlot;
  const itemClass = isCard ? styles.card : styles.slot;

  return (
    <div className={`${styles.grid} ${className ?? defaultGridClass}`}>
      {items.map((item) => {
        const selected = item.id === selectedId;
        const extra = getItemClassName?.(item) ?? '';

        return (
          <div
            key={item.id}
            className={`${itemClass} ${selected ? styles.selected : ''} ${extra}`}
            onClick={() => onSelect?.(item)}
          >
            {renderItem ? (
              renderItem(item, selected)
            ) : isCard ? (
              <DefaultCardContent
                item={item}
                renderMeta={renderMeta}
              />
            ) : (
              <>
                {renderThumbnail ? (
                  renderThumbnail(item, selected)
                ) : (
                  <DefaultSlotContent item={item} />
                )}
              </>
            )}
            {renderOverlay?.(item, selected)}
            <div className={`${styles.rarityStrip} ${rarityClass[item.rarity]}`} />
          </div>
        );
      })}
      {Array.from({ length: emptySlots }, (_, i) => (
        <div key={`empty-${i}`} className={`${itemClass} ${styles.empty}`} />
      ))}
    </div>
  );
}
