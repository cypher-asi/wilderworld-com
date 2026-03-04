import type { Rarity } from '@/app/_shared/ItemSelector';
import type { InventoryItem } from '../../page';
import styles from './ItemInspector.module.css';

interface ItemInspectorProps {
  item: InventoryItem | null;
}

const rarityClass: Record<Rarity, string> = {
  common: styles.rarityCommon,
  uncommon: styles.rarityUncommon,
  rare: styles.rarityRare,
  epic: styles.rarityEpic,
  legendary: styles.rarityLegendary,
  wild: styles.rarityWild,
};

export function ItemInspector({ item }: ItemInspectorProps) {
  return (
    <aside className={styles.panel} aria-label="Item inspector">
      {!item ? (
        <div className={styles.empty}>Select an item</div>
      ) : (
        <>
          <div className={styles.preview} style={{ background: item.bgColor }}>
            <span className={styles.previewLabel}>{item.name[0]}</span>
          </div>
          <div className={styles.details}>
            <div className={styles.headerRow}>
              <div>
                <div className={styles.itemName}>{item.name}</div>
                <div className={styles.collection}>{item.collection}</div>
              </div>
              <span className={`${styles.rarityBadge} ${rarityClass[item.rarity]}`}>
                {item.rarity}
              </span>
            </div>

            <div className={styles.statsList}>
              <span className={styles.statsLabel}>Properties</span>
              <div className={styles.statRow}>
                <span className={styles.statKey}>Type</span>
                <span className={styles.statValue}>{item.type}</span>
              </div>
              <div className={styles.statRow}>
                <span className={styles.statKey}>Collection</span>
                <span className={styles.statValue}>{item.collection}</span>
              </div>
              <div className={styles.statRow}>
                <span className={styles.statKey}>Rarity</span>
                <span className={styles.statValue} style={{ textTransform: 'capitalize' }}>
                  {item.rarity}
                </span>
              </div>
              {item.stats.map((s) => (
                <div key={s.label} className={styles.statRow}>
                  <span className={styles.statKey}>{s.label}</span>
                  <span className={styles.statValue}>{s.value}</span>
                </div>
              ))}
            </div>

            <div className={styles.actions}>
              <button type="button" className={styles.actionButton}>
                Equip
              </button>
              <button type="button" className={styles.actionButton}>
                List for Sale
              </button>
            </div>
          </div>
        </>
      )}
    </aside>
  );
}
