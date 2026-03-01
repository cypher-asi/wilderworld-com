'use client';

import { useState } from 'react';
import styles from './RecentActivityPanel.module.css';

interface ActivityItem {
  username: string;
  action: string;
  quantity: string;
  timeAgo: string;
}

const fakeRecentActivity: ActivityItem[] = [
  { username: 'meow', action: 'bought', quantity: '10 packs', timeAgo: '15m' },
  { username: 'vanta', action: 'bought', quantity: '3 packs', timeAgo: '18m' },
  { username: 'luma', action: 'bought', quantity: '6 packs', timeAgo: '24m' },
  { username: 'echo', action: 'bought', quantity: '1 pack', timeAgo: '28m' },
  { username: 'nyx', action: 'bought', quantity: '12 packs', timeAgo: '33m' },
  { username: 'kairo', action: 'bought', quantity: '2 packs', timeAgo: '39m' },
  { username: 'sola', action: 'bought', quantity: '5 packs', timeAgo: '43m' },
  { username: 'zeph', action: 'bought', quantity: '8 packs', timeAgo: '49m' },
  { username: 'atlas', action: 'bought', quantity: '4 packs', timeAgo: '56m' },
  { username: 'rune', action: 'bought', quantity: '7 packs', timeAgo: '1h' },
];

export function RecentActivityPanel() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) {
    return (
      <button
        type="button"
        className={styles.panelToggle}
        onClick={() => setIsVisible(true)}
        aria-label="Show recent activity panel"
      >
        Activity
      </button>
    );
  }

  return (
    <aside className={styles.panel} aria-label="Recent activity">
      <div className={styles.header}>
        <p className={styles.heading}>Recent Activity</p>
        <button
          type="button"
          className={styles.hideButton}
          onClick={() => setIsVisible(false)}
          aria-label="Hide recent activity panel"
        >
          Hide
        </button>
      </div>
      <ul className={styles.list}>
        {fakeRecentActivity.map((item) => (
          <li key={`${item.username}-${item.timeAgo}`} className={styles.listItem}>
            <span className={styles.activityLine}>
              <span className={styles.username}>@{item.username}</span> {item.action} {item.quantity}
            </span>
            <span className={styles.timeAgo}>{item.timeAgo}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
