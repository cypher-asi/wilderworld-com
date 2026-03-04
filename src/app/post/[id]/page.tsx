'use client';

import { useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import styles from './page.module.css';

interface GridItem {
  id: number;
  height: number;
  seed: number;
}

const HEIGHT_POOL = [
  220, 280, 340, 400, 180, 300, 260, 360, 240, 320, 200, 380,
  250, 290, 350, 210, 270, 330, 190, 310, 230, 370, 280, 340,
];

const AUTHOR_NAMES = [
  'Kai Tanaka', 'Nova Chen', 'Rune Eriksen', 'Zara Okafor',
  'Lux Moreau', 'Ash Volkov', 'Mika Sato', 'Orion Blake',
  'Vera Stein', 'Neo Reyes', 'Juno Park', 'Axel Dune',
];

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function heightFromSeed(seed: number): number {
  return HEIGHT_POOL[Math.floor(seededRandom(seed) * HEIGHT_POOL.length)];
}

function generateRecs(baseSeed: number, count: number): GridItem[] {
  return Array.from({ length: count }, (_, i) => {
    const id = baseSeed * 1000 + i;
    const seed = Math.floor(seededRandom(id + 7000) * 9999);
    return {
      id,
      height: heightFromSeed(seed),
      seed,
    };
  });
}

export default function PostPage() {
  const params = useParams();
  const router = useRouter();
  const postSeed = Number(params.id);
  const postHeight = heightFromSeed(postSeed);
  const authorName = AUTHOR_NAMES[postSeed % AUTHOR_NAMES.length];

  const sideRecs = useMemo(() => generateRecs(postSeed, 18), [postSeed]);
  const moreRecs = useMemo(() => generateRecs(postSeed + 1, 24), [postSeed]);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.left}>
          <button
            type="button"
            className={styles.back}
            onClick={() => router.back()}
            aria-label="Go back"
          >
            <ArrowLeft size={18} />
          </button>
          <img
            src={`https://picsum.photos/seed/${postSeed}/800/${Math.round(800 * (postHeight / 400))}`}
            alt=""
            className={styles.mainImage}
            width={800}
            height={Math.round(800 * (postHeight / 400))}
          />
          <div className={styles.meta}>
            <div className={styles.author}>
              <div className={styles.avatar} />
              <span className={styles.authorName}>{authorName}</span>
            </div>
            <div className={styles.comments}>
              <p className={styles.noComments}>No comments yet</p>
              <div className={styles.commentInput}>
                <input type="text" placeholder="Add a comment to start the conversation" />
              </div>
            </div>
          </div>
        </div>

        <div className={styles.right}>
          {sideRecs.map((rec) => (
            <Link key={rec.id} href={`/post/${rec.seed}`} className={styles.recCard}>
              <img
                src={`https://picsum.photos/seed/${rec.seed}/400/${rec.height}`}
                alt=""
                loading="lazy"
                className={styles.recImage}
                width={400}
                height={rec.height}
              />
            </Link>
          ))}
        </div>
      </div>

      <div className={styles.moreSection}>
        <p className={styles.moreLabel}>More to explore</p>
        <div className={styles.moreGrid}>
          {moreRecs.map((rec) => (
            <Link key={rec.id} href={`/post/${rec.seed}`} className={styles.recCard}>
              <img
                src={`https://picsum.photos/seed/${rec.seed}/400/${rec.height}`}
                alt=""
                loading="lazy"
                className={styles.recImage}
                width={400}
                height={rec.height}
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
