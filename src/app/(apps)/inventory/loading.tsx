import p from './page.module.css';
import s from './loading.module.css';
import sk from '@/app/_shared/Skeleton/Skeleton.module.css';

const SLOT_COUNT = 48;
const FILTER_LABELS = ['All', 'Weapons', 'Vehicles', 'Creatures', 'Sneakers', 'Properties', 'Resources'];

export default function InventoryLoading() {
  return (
    <div className={p.page}>
      <aside className={s.panel}>
        <div className={s.panelEmpty}>
          <div className={`${s.panelEmptyBone} ${sk.bone}`} />
        </div>
      </aside>
      <div className={p.content}>
        <div className={p.sectionTitle}>
          <div className={`${s.sectionTitleBone} ${sk.bone}`} />
        </div>
        <div className={p.filters}>
          {FILTER_LABELS.map((label) => (
            <div key={label} className={s.filterPill}>
              <div className={`${s.filterPillBone} ${sk.bone}`} style={{ width: label.length * 6.5 }} />
            </div>
          ))}
        </div>
        <div className={s.grid}>
          {Array.from({ length: SLOT_COUNT }, (_, i) => (
            <div key={i} className={`${s.slot} ${sk.bone}`} />
          ))}
        </div>

        <div className={p.sectionTitle}>
          <div className={`${s.sectionTitleBone} ${sk.bone}`} />
        </div>
        <div className={p.backpackGrid}>
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className={`${s.backpackSlotBone} ${sk.bone}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
