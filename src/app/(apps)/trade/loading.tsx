import p from './page.module.css';
import s from './loading.module.css';
import sk from '@/app/_shared/Skeleton/Skeleton.module.css';

const CARD_COUNT = 8;
const ROW_COUNT = 12;

function CardSkeleton() {
  return (
    <div className={s.card}>
      <div className={`${s.cardThumb} ${sk.bone}`} />
      <div className={s.cardBody}>
        <div className={`${s.cardName} ${sk.bone}`} />
        <div className={`${s.cardCreator} ${sk.bone}`} />
        <div className={s.cardMeta}>
          {[0, 1, 2].map((j) => (
            <div key={j} className={s.cardMetaItem}>
              <div className={`${s.cardMetaLabel} ${sk.bone}`} />
              <div className={`${s.cardMetaValue} ${sk.bone}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TradeLoading() {
  return (
    <div className={p.page}>
      <aside className={s.panel}>
        <div className={s.panelHeader}>
          <div className={`${s.panelTabs} ${sk.bone}`} />
          <div className={`${s.panelPeriod} ${sk.bone}`} />
        </div>
        <div className={s.panelLabels}>
          <div className={`${s.panelLabel} ${sk.bone}`} />
          <div className={`${s.panelLabel} ${sk.bone}`} />
        </div>
        <div className={s.panelList}>
          {Array.from({ length: ROW_COUNT }, (_, i) => (
            <div key={i} className={s.panelRow}>
              <div className={s.panelCollectionInfo}>
                <div className={`${s.panelAvatar} ${sk.bone}`} />
                <div className={`${s.panelName} ${sk.bone}`} />
              </div>
              <div className={s.panelPriceInfo}>
                <div className={`${s.panelPrice} ${sk.bone}`} />
                <div className={`${s.panelChange} ${sk.bone}`} />
              </div>
            </div>
          ))}
        </div>
      </aside>
      <div className={p.content}>
        <div className={`${s.banner} ${sk.bone}`} />
        <section className={p.collectionsSection}>
          <div className={p.sectionTitle}>
            <div className={`${s.sectionTitleBone} ${sk.bone}`} />
          </div>
          <div className={p.collectionsGrid}>
            {Array.from({ length: CARD_COUNT }, (_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
