import { Lock } from 'lucide-react';
import type { Rarity } from '@/app/_shared/ItemSelector';
import styles from './EquipmentSlot.module.css';

export type { Rarity };

export type SlotType =
  | 'head'
  | 'shoulders'
  | 'weapon'
  | 'chest'
  | 'gloves'
  | 'boots'
  | 'ring'
  | 'amulet';

export interface EquippedItem {
  id: string;
  name: string;
  rarity: Rarity;
  enhanceLevel: number;
  icon?: string;
}

interface EquipmentSlotProps {
  slotType: SlotType;
  slotLabel: string;
  item?: EquippedItem;
  locked?: boolean;
  selected?: boolean;
  onClick?: () => void;
}

const rarityBorder: Record<Rarity, string> = {
  common: styles.rarityCommon,
  uncommon: styles.rarityUncommon,
  rare: styles.rarityRare,
  epic: styles.rarityEpic,
  legendary: styles.rarityLegendary,
  wild: styles.rarityWild,
};

const SLOT_ICONS: Record<SlotType, string> = {
  head: '🪖',
  shoulders: '🛡',
  weapon: '⚔',
  chest: '🧥',
  gloves: '🧤',
  boots: '👢',
  ring: '💍',
  amulet: '📿',
};

export function EquipmentSlot({
  slotType,
  slotLabel,
  item,
  locked,
  selected,
  onClick,
}: EquipmentSlotProps) {
  if (locked) {
    return (
      <div className={`${styles.slot} ${styles.slotLocked}`} title={slotLabel}>
        <Lock size={16} strokeWidth={1.6} />
      </div>
    );
  }

  const hasItem = !!item;

  return (
    <div
      className={`${styles.slot} ${hasItem ? rarityBorder[item.rarity] : ''} ${selected ? styles.slotSelected : ''}`}
      onClick={onClick}
      title={item ? `${item.name} +${item.enhanceLevel}` : slotLabel}
    >
      {hasItem ? (
        <>
          <span className={styles.icon}>{item.icon ?? SLOT_ICONS[slotType]}</span>
          {item.enhanceLevel > 0 && (
            <span className={styles.enhanceBadge}>+{item.enhanceLevel}</span>
          )}
        </>
      ) : (
        <span className={styles.emptyIcon}>{SLOT_ICONS[slotType]}</span>
      )}
    </div>
  );
}
