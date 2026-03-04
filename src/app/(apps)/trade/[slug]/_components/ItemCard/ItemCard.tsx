import type { Rarity } from '@/app/_shared/ItemSelector';
import styles from './ItemCard.module.css';

export type ItemVariant = 'card' | 'row';

interface ItemCardProps {
  name: string;
  tokenId: number;
  price: string;
  currency: string;
  rarity: Rarity;
  listed: boolean;
  lastSale?: string;
  bgColor: string;
  variant?: ItemVariant;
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

const rarityLabel: Record<Rarity, string> = {
  common: 'Common',
  uncommon: 'Uncommon',
  rare: 'Rare',
  epic: 'Epic',
  legendary: 'Legendary',
  wild: 'Wild',
};

function PriceDisplay({ listed, price, currency, lastSale, className }: {
  listed: boolean; price: string; currency: string; lastSale?: string; className?: string;
}) {
  if (listed && price) {
    return (
      <span className={`${styles.price} ${className ?? ''}`}>
        {price} <span className={styles.currency}>{currency}</span>
      </span>
    );
  }
  if (lastSale) {
    return (
      <span className={`${styles.lastSale} ${className ?? ''}`}>
        Last {lastSale} {currency}
      </span>
    );
  }
  return <span className={`${styles.notListed} ${className ?? ''}`}>--</span>;
}

export function ItemCard({
  name,
  tokenId,
  price,
  currency,
  rarity,
  listed,
  lastSale,
  bgColor,
  variant = 'card',
  onClick,
}: ItemCardProps) {
  if (variant === 'row') {
    return (
      <div className={styles.row} onClick={onClick} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') onClick?.(); }}>
        <div className={styles.rowThumb} style={{ background: bgColor }}>
          <span className={styles.rowThumbLabel}>{name[0]}</span>
        </div>
        <span className={styles.rowName}>{name}</span>
        <span className={styles.rowTokenId}>#{tokenId}</span>
        <span className={`${styles.rowRarity} ${rarityClass[rarity]}`}>{rarityLabel[rarity]}</span>
        <PriceDisplay listed={listed} price={price} currency={currency} lastSale={lastSale} className={styles.rowPrice} />
        <span className={styles.rowStatus}>{listed ? 'Listed' : 'Not listed'}</span>
      </div>
    );
  }

  return (
    <article className={styles.card} onClick={onClick} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') onClick?.(); }}>
      <div className={styles.thumbnail} style={{ background: bgColor }}>
        <span className={styles.thumbLabel}>{name[0]}</span>
      </div>
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <span className={styles.name}>{name}</span>
          <span className={styles.tokenId}>#{tokenId}</span>
        </div>
        <PriceDisplay listed={listed} price={price} currency={currency} lastSale={lastSale} />
      </div>
      <div className={`${styles.rarityStrip} ${rarityClass[rarity]}`} />
    </article>
  );
}
