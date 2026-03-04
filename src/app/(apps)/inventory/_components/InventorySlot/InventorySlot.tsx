import type { Rarity } from '@/app/_shared/ItemSelector';
import styles from './InventorySlot.module.css';

export type { Rarity };

export interface InventoryItem {
  id: string;
  name: string;
  collection: string;
  rarity: Rarity;
  type: string;
  bgColor: string;
  stats: { label: string; value: string }[];
}

interface InventorySlotProps {
  item?: InventoryItem;
  selected?: boolean;
  equipped?: boolean;
  onClick?: () => void;
}

const rarityClass: Record<Rarity, string> = {
  common: styles.rarityCommon,
  uncommon: styles.rarityUncommon,
  rare: styles.rarityRare,
  epic: styles.rarityEpic,
  legendary: styles.rarityLegendary,
  wild: styles.rarityWild,
};

export function InventorySlot({ item, selected, equipped, onClick }: InventorySlotProps) {
  if (!item) {
    return <div className={`${styles.slot} ${styles.slotEmpty}`} />;
  }

  return (
    <div
      className={`${styles.slot} ${selected ? styles.slotSelected : ''} ${equipped ? styles.slotEquipped : ''}`}
      onClick={onClick}
    >
      <div className={styles.thumbnail}>
        <span className={styles.thumbLabel}>{item.name[0]}</span>
      </div>
      {equipped && <span className={styles.equippedBadge}>E</span>}
      <div className={`${styles.rarityStrip} ${rarityClass[item.rarity]}`} />
    </div>
  );
}
