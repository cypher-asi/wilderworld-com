'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './FeaturedDropsBanner.module.css';

interface FeaturedDrop {
  slug: string;
  title: string;
  creator: string;
  floorPrice: string;
  items: string;
  totalVolume: string;
  listed: string;
  bgColor: string;
}

const featuredDrops: FeaturedDrop[] = [
  {
    slug: 'the-del-mundos',
    title: 'The Del Mundos',
    creator: 'RayD3lMundo',
    floorPrice: '0.0619 ETH',
    items: '10,000',
    totalVolume: '563.64 ETH',
    listed: '8.2%',
    bgColor: '#1a1a1a',
  },
  {
    slug: 'wilder-wheels',
    title: 'Wilder Wheels',
    creator: 'WilderWorld',
    floorPrice: '0.12 ETH',
    items: '5,000',
    totalVolume: '1,240 ETH',
    listed: '4.1%',
    bgColor: '#1a1a1a',
  },
  {
    slug: 'wilder-cribs',
    title: 'Wilder Cribs',
    creator: 'WilderWorld',
    floorPrice: '0.35 ETH',
    items: '3,500',
    totalVolume: '890.2 ETH',
    listed: '6.7%',
    bgColor: '#1a1a1a',
  },
];

const AUTO_ROTATE_MS = 6000;

export function FeaturedDropsBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = featuredDrops.length;

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(((index % total) + total) % total);
    },
    [total],
  );

  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  useEffect(() => {
    const timer = setInterval(() => goTo(activeIndex + 1), AUTO_ROTATE_MS);
    return () => clearInterval(timer);
  }, [activeIndex, goTo]);

  return (
    <section className={styles.banner} aria-label="Featured drops">
      <div className={styles.slideTrack}>
        {featuredDrops.map((d, i) => (
          <Link
            key={d.title}
            href={`/trade/${d.slug}`}
            className={`${styles.slide} ${i === activeIndex ? styles.slideActive : ''}`}
            style={{ background: d.bgColor }}
            aria-hidden={i !== activeIndex}
            tabIndex={i === activeIndex ? 0 : -1}
          >
            <div className={styles.slideContent}>
              <h2 className={styles.dropTitle}>{d.title}</h2>
              <p className={styles.creator}>
                By {d.creator}
              </p>
              <div className={styles.stats}>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>FLOOR PRICE</span>
                  <span className={styles.statValue}>{d.floorPrice}</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>ITEMS</span>
                  <span className={styles.statValue}>{d.items}</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>TOTAL VOLUME</span>
                  <span className={styles.statValue}>{d.totalVolume}</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>LISTED</span>
                  <span className={styles.statValue}>{d.listed}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <button
        type="button"
        className={`${styles.arrow} ${styles.arrowLeft}`}
        onClick={goPrev}
        aria-label="Previous featured drop"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        className={`${styles.arrow} ${styles.arrowRight}`}
        onClick={goNext}
        aria-label="Next featured drop"
      >
        <ChevronRight size={20} />
      </button>

      <div className={styles.dots} role="tablist" aria-label="Featured drop slides">
        {featuredDrops.map((d, i) => (
          <button
            key={d.title}
            type="button"
            role="tab"
            aria-selected={i === activeIndex}
            aria-label={`Go to ${d.title}`}
            className={`${styles.dot} ${i === activeIndex ? styles.dotActive : ''}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
}
