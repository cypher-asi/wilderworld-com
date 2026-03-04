import p from './page.module.css';
import s from './loading.module.css';
import sk from '@/app/_shared/Skeleton/Skeleton.module.css';

const ITEM_COUNT = 20;
const STATUS_WIDTHS = [26, 40, 60];
const RARITY_WIDTHS = [26, 55, 65, 34, 34, 70, 34];

export default function CollectionLoading() {
  return (
    <div className={p.page}>
      <div className={p.content}>
        <header className={p.header}>
          <div className={`${s.backLinkBone} ${sk.bone}`} />

          <div className={p.titleRow}>
            <div className={`${s.titleBone} ${sk.bone}`} />
            <div className={`${s.creatorBone} ${sk.bone}`} />
          </div>

          <div className={p.stats}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={p.stat}>
                <div className={`${s.statLabelBone} ${sk.bone}`} />
                <div className={`${s.statValueBone} ${sk.bone}`} />
              </div>
            ))}
          </div>
        </header>

        <div className={s.filterBar}>
          <div className={s.filterFilters}>
            <div className={s.filterGroup}>
              {STATUS_WIDTHS.map((w, i) => (
                <div key={i} className={`${s.filterPill} ${sk.bone}`} style={{ width: w }} />
              ))}
            </div>
            <div className={s.filterGroup}>
              {RARITY_WIDTHS.map((w, i) => (
                <div key={i} className={`${s.filterPill} ${sk.bone}`} style={{ width: w }} />
              ))}
            </div>
          </div>
          <div className={s.filterRight}>
            <div className={`${s.filterCount} ${sk.bone}`} />
            <div className={`${s.filterSort} ${sk.bone}`} />
            <div className={s.filterViewToggle}>
              {[0, 1, 2].map((i) => (
                <div key={i} className={`${s.filterViewBtn} ${sk.bone}`} />
              ))}
            </div>
          </div>
        </div>

        <div className={p.gridSmall}>
          {Array.from({ length: ITEM_COUNT }, (_, i) => (
            <div key={i} className={s.item}>
              <div className={`${s.itemThumb} ${sk.bone}`} />
              <div className={s.itemBody}>
                <div className={`${s.itemName} ${sk.bone}`} />
                <div className={`${s.itemPrice} ${sk.bone}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
