'use client';

import { ChevronDown, Grid2x2, Grid3x3, List } from 'lucide-react';
import type { Rarity } from '@/app/_shared/ItemSelector';
import styles from './FilterBar.module.css';

export type ViewMode = 'grid' | 'large-grid' | 'table';
type StatusFilter = 'all' | 'listed' | 'not-listed';
type SortOption = 'price-asc' | 'price-desc';

interface FilterBarProps {
  status: StatusFilter;
  rarity: Rarity | 'all';
  sort: SortOption;
  viewMode: ViewMode;
  onStatusChange: (status: StatusFilter) => void;
  onRarityChange: (rarity: Rarity | 'all') => void;
  onSortChange: (sort: SortOption) => void;
  onViewModeChange: (mode: ViewMode) => void;
  resultCount: number;
}

const statusOptions: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'listed', label: 'Listed' },
  { id: 'not-listed', label: 'Not Listed' },
];

const rarityOptions: { id: Rarity | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'common', label: 'Common' },
  { id: 'uncommon', label: 'Uncommon' },
  { id: 'rare', label: 'Rare' },
  { id: 'epic', label: 'Epic' },
  { id: 'legendary', label: 'Legendary' },
  { id: 'wild', label: 'Wild' },
];

const sortOptions: { id: SortOption; label: string }[] = [
  { id: 'price-asc', label: 'Price low to high' },
  { id: 'price-desc', label: 'Price high to low' },
];

const viewModes: { id: ViewMode; icon: typeof Grid3x3; label: string }[] = [
  { id: 'grid', icon: Grid3x3, label: 'Small grid' },
  { id: 'large-grid', icon: Grid2x2, label: 'Large grid' },
  { id: 'table', icon: List, label: 'Table' },
];

export function FilterBar({
  status,
  rarity,
  sort,
  viewMode,
  onStatusChange,
  onRarityChange,
  onSortChange,
  onViewModeChange,
  resultCount,
}: FilterBarProps) {
  return (
    <div className={styles.bar}>
      <div className={styles.filters}>
        <div className={styles.group} role="tablist" aria-label="Status filter">
          {statusOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={status === opt.id}
              className={`${styles.pill} ${status === opt.id ? styles.pillActive : ''}`}
              onClick={() => onStatusChange(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className={styles.group} role="tablist" aria-label="Rarity filter">
          {rarityOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={rarity === opt.id}
              className={`${styles.pill} ${rarity === opt.id ? styles.pillActive : ''}`}
              onClick={() => onRarityChange(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.right}>
        <span className={styles.count}>{resultCount.toLocaleString()} items</span>

        <div className={styles.sortWrapper}>
          <select
            className={styles.sort}
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Sort items"
          >
            {sortOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown size={12} className={styles.sortIcon} />
        </div>

        <div className={styles.viewToggle} role="radiogroup" aria-label="View mode">
          {viewModes.map((vm) => {
            const Icon = vm.icon;
            return (
              <button
                key={vm.id}
                type="button"
                role="radio"
                aria-checked={viewMode === vm.id}
                aria-label={vm.label}
                className={`${styles.viewBtn} ${viewMode === vm.id ? styles.viewBtnActive : ''}`}
                onClick={() => onViewModeChange(vm.id)}
              >
                <Icon size={15} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
