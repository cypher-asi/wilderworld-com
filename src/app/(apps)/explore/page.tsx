'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

interface GridItem {
  id: number;
  height: number;
  seed: number;
}

const BATCH_SIZE = 40;

const HEIGHT_POOL = [
  220, 280, 340, 400, 180, 300, 260, 360, 240, 320, 200, 380,
  250, 290, 350, 210, 270, 330, 190, 310, 230, 370, 280, 340,
];

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function generateItems(startId: number, count: number): GridItem[] {
  return Array.from({ length: count }, (_, i) => {
    const id = startId + i;
    const rand = seededRandom(id);
    return {
      id,
      height: HEIGHT_POOL[Math.floor(rand * HEIGHT_POOL.length)],
      seed: Math.floor(seededRandom(id + 1000) * 9999),
    };
  });
}

export default function ExplorePage() {
  const [items, setItems] = useState<GridItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(0);

  useEffect(() => {
    const initial = generateItems(0, BATCH_SIZE);
    nextIdRef.current = BATCH_SIZE;
    setItems(initial);
    setMounted(true);
  }, []);

  const loadMore = useCallback(() => {
    const newItems = generateItems(nextIdRef.current, BATCH_SIZE);
    nextIdRef.current += BATCH_SIZE;
    setItems(prev => [...prev, ...newItems]);
  }, []);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !mounted) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: '800px' }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadMore, mounted]);

  if (!mounted) return null;

  return (
    <div className={styles.page}>
      <div className={styles.edgeLeft} />
      <div className={styles.grid}>
        {items.map((item) => (
          <Link key={item.id} href={`/post/${item.seed}`} className={styles.card}>
            <img
              src={`https://picsum.photos/seed/${item.seed}/400/${item.height}`}
              alt=""
              loading="lazy"
              className={styles.image}
              width={400}
              height={item.height}
            />
          </Link>
        ))}
      </div>
      <div ref={sentinelRef} className={styles.sentinel} />
    </div>
  );
}
