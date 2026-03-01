import { Headline } from './_components/Headline';
import styles from './page.module.css';

export default function Home() {
  const drop = {
    videoSrc: '/drops/drop-2027844271118733489.mp4',
    countdown: 'TBD',
    itemsRemaining: 'TBD',
    priceUsd: '$0.00',
    priceWild: '0 WILD',
    description: 'Drop details coming soon.',
    category: 'General',
  };

  return (
    <>
      <Headline />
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
            <p>
              <span className={styles.label}>Countdown:</span> {drop.countdown}
            </p>
            <p>
              <span className={styles.label}>Items Remaining:</span> {drop.itemsRemaining}
            </p>
            <p>
              <span className={styles.label}>Price:</span> {drop.priceUsd} / {drop.priceWild}
            </p>
            <p>
              <span className={styles.label}>Description:</span> {drop.description}
            </p>
            <p>
              <span className={styles.label}>Category:</span> {drop.category}
            </p>
            <button type="button" className={styles.buyNowButton}>
              BUY NOW
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
