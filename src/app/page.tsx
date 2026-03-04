 'use client';

import { useEffect, useState } from 'react';
import { Headline } from './_components/Headline';
import { RecentActivityPanel } from './_components/RecentActivityPanel';
import styles from './page.module.css';

const SIMULATED_COUNTDOWN_SECONDS = 3 * 24 * 60 * 60 + 4 * 60 * 60 + 12 * 60 + 30;

function formatCountdown(totalSeconds: number) {
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [days, hours, minutes, seconds].map((value) => String(value).padStart(2, '0')).join(':');
}

export default function Home() {
  const [remainingSeconds, setRemainingSeconds] = useState(SIMULATED_COUNTDOWN_SECONDS);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRemainingSeconds((current) => (current <= 1 ? SIMULATED_COUNTDOWN_SECONDS : current - 1));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  const drop = {
    videoSrc: '/drops/drop-2027844271118733489.mp4',
    countdown: formatCountdown(remainingSeconds),
    itemsLeft: '44 items left',
    itemName: 'Stage 2 ECU Remap',
    industry: 'VEHICLE PART',
    description: 'Optimized performance tune delivering sharper throttle response and stronger mid-range torque.',
    price: '$9',
  };

  return (
    <>
      <Headline />
      <RecentActivityPanel />
      <div className={styles.page}>
        <section className={styles.dropWrap}>
          <video
            className={styles.dropVideo}
            src={drop.videoSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
          <div className={styles.dropMeta}>
            <div className={styles.itemHeader}>
              <p className={styles.itemName}>{drop.itemName}</p>
              <span className={styles.industryLabel}>{drop.industry}</span>
            </div>
            <div className={styles.itemDescription}>{drop.description}</div>
          </div>
          <div className={styles.buyNowWrap}>
            <button type="button" className={styles.buyNowButton}>
              <span className={styles.buyNowLabel}>BUY NOW</span>
              <span className={styles.buyNowPrice}>{drop.price}</span>
            </button>
            <div className={styles.countdownRow}>
              <p className={styles.countdownValue}>{drop.countdown}</p>
              <span className={styles.itemsLeft}>{drop.itemsLeft}</span>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
