import styles from './CharacterStats.module.css';

export interface CharacterStatEntry {
  label: string;
  value: string | number;
}

interface CharacterStatsProps {
  name: string;
  characterClass: string;
  level: number;
  xpPercent: number;
  stats: CharacterStatEntry[];
}

export function CharacterStats({
  name,
  characterClass,
  level,
  xpPercent,
  stats,
}: CharacterStatsProps) {
  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.classBadge}>{characterClass}</span>
        <span className={styles.name}>{name}</span>
      </div>

      <div className={styles.levelRow}>
        <span className={styles.levelLabel}>Lv {level}</span>
        <div className={styles.xpBar}>
          <div className={styles.xpFill} style={{ width: `${xpPercent}%` }} />
        </div>
      </div>

      <div className={styles.statsList}>
        {stats.map((s) => (
          <div key={s.label} className={styles.statRow}>
            <span className={styles.statLabel}>{s.label}</span>
            <span className={styles.statValue}>
              {typeof s.value === 'number' ? s.value.toLocaleString() : s.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
