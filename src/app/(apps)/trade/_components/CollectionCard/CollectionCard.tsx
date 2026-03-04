import { BadgeCheck } from 'lucide-react';
import styles from './CollectionCard.module.css';

export interface CollectionCardProps {
  name: string;
  creator: string;
  verified: boolean;
  floorPrice: string;
  currency: string;
  totalVolume: string;
  items: string;
  bgColor: string;
}

export function CollectionCard({
  name,
  creator,
  verified,
  floorPrice,
  currency,
  totalVolume,
  items,
  bgColor,
}: CollectionCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.thumbnail} style={{ background: bgColor }}>
        <span className={styles.thumbLabel}>{name[0]}</span>
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>
          {name}
          {verified && <BadgeCheck size={13} className={styles.verified} />}
        </h3>
        <p className={styles.creator}>by {creator}</p>
        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Floor</span>
            <span className={styles.metaValue}>
              {floorPrice} {currency}
            </span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Volume</span>
            <span className={styles.metaValue}>{totalVolume}</span>
          </div>
          <div className={styles.metaItem}>
            <span className={styles.metaLabel}>Items</span>
            <span className={styles.metaValue}>{items}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
