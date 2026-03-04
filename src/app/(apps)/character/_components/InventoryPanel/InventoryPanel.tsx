'use client';

import { useState } from 'react';
import type { Rarity } from '@/app/_shared/ItemSelector';
import styles from './InventoryPanel.module.css';

export interface InventoryEntry {
  id: string;
  name: string;
  rarity: Rarity;
  enhanceLevel: number;
  category: 'gear' | 'misc';
  icon?: string;
}

interface InventoryPanelProps {
  items: InventoryEntry[];
  capacity: number;
  onItemClick?: (item: InventoryEntry) => void;
  selectedId?: string | null;
}

const tabs = [
  { id: 'all', label: 'All' },
  { id: 'gear', label: 'Gear' },
  { id: 'misc', label: 'Misc' },
] as const;

type TabId = (typeof tabs)[number]['id'];

const GRID_SLOTS = 60;

const rarityStrip: Record<Rarity, string> = {
  common: styles.stripCommon,
  uncommon: styles.stripUncommon,
  rare: styles.stripRare,
  epic: styles.stripEpic,
  legendary: styles.stripLegendary,
  wild: styles.stripWild,
};

export function InventoryPanel({
  items,
  capacity,
  onItemClick,
  selectedId,
}: InventoryPanelProps) {
  const [activeTab, setActiveTab] = useState<TabId>('all');

  const filtered =
    activeTab === 'all' ? items : items.filter((i) => i.category === activeTab);

  const emptySlots = Math.max(0, GRID_SLOTS - filtered.length);

  return (
    <aside className={styles.panel}>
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
        <span className={styles.capacity}>
          {items.length}/{capacity}
        </span>
      </div>

      <div className={styles.grid}>
        {filtered.map((item) => (
          <div
            key={item.id}
            className={`${styles.slot} ${item.id === selectedId ? styles.slotSelected : ''}`}
            onClick={() => onItemClick?.(item)}
            title={`${item.name} +${item.enhanceLevel}`}
          >
            <span className={styles.slotIcon}>{item.icon ?? item.name[0]}</span>
            {item.enhanceLevel > 0 && (
              <span className={styles.slotEnhance}>+{item.enhanceLevel}</span>
            )}
            <div className={`${styles.slotStrip} ${rarityStrip[item.rarity]}`} />
          </div>
        ))}
        {Array.from({ length: emptySlots }, (_, i) => (
          <div key={`empty-${i}`} className={`${styles.slot} ${styles.slotEmpty}`} />
        ))}
      </div>

      <div className={styles.footer}>
        <div className={styles.sortRow}>
          <span className={styles.recoveryLabel}>8% natural recovery</span>
          <span className={styles.sortLabel}>Rarity</span>
        </div>
        <div className={styles.actions}>
          <button type="button" className={styles.actionBtn}>
            Salvage All
          </button>
          <button type="button" className={styles.actionBtnPrimary}>
            Auto Equip
          </button>
        </div>
      </div>
    </aside>
  );
}
