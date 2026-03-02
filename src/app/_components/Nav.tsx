'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Topbar } from '@cypher-asi/zui';
import { ChevronRight } from 'lucide-react';
import { BottomWidget } from './BottomWidget';
import styles from './Nav.module.css';

interface SubItem {
  id: string;
  label: string;
  href?: string;
}

interface NavSection {
  id: string;
  label: string;
  href?: string;
  subItems?: SubItem[];
}

const sections: NavSection[] = [
  {
    id: 'economy',
    label: 'SHOP',
    subItems: [
      { id: 'economy-drops', label: 'DAILY', href: '/drops' },
      { id: 'economy-packs', label: 'PACKS', href: '/packs' },
      { id: 'economy-mining', label: 'MINING', href: '/mining' },
      { id: 'economy-trade', label: 'TRADE', href: '/trade' },
    ],
  },
  {
    id: 'collections',
    label: 'COLLECT',
    subItems: [
      { id: 'collections-wilder-wheels', label: 'WILDER WHEELS', href: '/collections/wilder-wheels' },
      { id: 'collections-wilder-kicks', label: 'WILDER KICKS', href: '/collections/wilder-kicks' },
      { id: 'collections-wilder-beasts', label: 'WILDER BEASTS', href: '/collections/wilder-beasts' },
      { id: 'collections-wilder-motos', label: 'WILDER MOTOS', href: '/collections/wilder-motos' },
      { id: 'collections-wilder-crafts', label: 'WILDER CRAFTS', href: '/collections/wilder-crafts' },
      { id: 'collections-wilder-pals', label: 'WILDER PALS', href: '/collections/wilder-pals' },
      { id: 'collections-wilder-land', label: 'WILDER LAND', href: '/collections/wilder-land' },
      { id: 'collections-wilder-avatars', label: 'WILDER AVATARS', href: '/collections/wilder-avatars' },
    ],
  },
  {
    id: 'play',
    label: 'PLAY',
    subItems: [
      { id: 'wilder-world-game', label: 'GAME', href: '/game' },
      { id: 'wilder-world-city-of-wiami', label: 'CITY OF WIAMI', href: '/city-of-wiami' },
      { id: 'wilder-world-characters', label: 'CHARACTERS', href: '/characters' },
      { id: 'wilder-world-art', label: 'ART', href: '/art' },
      { id: 'wilder-web-wilder-web', label: 'WILDER WEB', href: '/wilder-web' },
      { id: 'wilder-web-wilder-mobile', label: 'WILDER MOBILE', href: '/wilder-mobile' },
    ],
  },
  {
    id: 'project',
    label: 'LEARN',
    subItems: [
      { id: 'project-vision-paper', label: 'VISION PAPER', href: '/vision-paper' },
      { id: 'project-wiki', label: 'WIKI', href: '/wiki' },
      { id: 'project-legal', label: 'LEGAL', href: '/legal' },
    ],
  },
  {
    id: 'exchanges',
    label: 'WILD',
    subItems: [
      { id: 'token-ethereum', label: 'ETHEREUM', href: '/ethereum' },
      { id: 'token-solana', label: 'SOLANA', href: '/solana' },
      { id: 'token-base', label: 'BASE', href: '/base' },
      { id: 'token-z-chain', label: 'Z CHAIN', href: '/z-chain' },
      { id: 'token-gate', label: 'GATE', href: '/gate' },
      { id: 'token-kucoin', label: 'KUCOIN', href: '/kucoin' },
      { id: 'token-coinmarketcap', label: 'COIN MARKET CAP', href: '/coinmarketcap' },
      { id: 'token-coingecko', label: 'COIN GECKO', href: '/coingecko' },
      { id: 'token-dexscreener', label: 'DEX SCREENER', href: '/dexscreener' },
    ],
  },
  { id: 'news', label: 'NEWS', href: '/news' },
  { id: 'metrics', label: 'METRICS', href: '/metrics' },
];

function AccordionSection({
  section,
  isOpen,
  onToggle,
  pathname,
}: {
  section: NavSection;
  isOpen: boolean;
  onToggle: () => void;
  pathname: string;
}) {
  const hasChildren = section.subItems && section.subItems.length > 0;

  if (!hasChildren) {
    const isActive = section.href === pathname;
    return (
      <div className={styles.section}>
        <Link
          href={section.href!}
          className={`${styles.sectionTrigger} ${isActive ? styles.active : ''}`}
        >
          <span>{section.label}</span>
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.section}>
      <button
        className={`${styles.sectionTrigger} ${isOpen ? styles.sectionTriggerOpen : ''}`}
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span>{section.label}</span>
        <ChevronRight
          size={12}
          className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
        />
      </button>
      <div
        className={`${styles.accordionContent} ${isOpen ? styles.accordionContentOpen : ''}`}
      >
        <div className={styles.accordionInner}>
          {section.subItems!.map((item) => {
            const isActive = item.href === pathname;
            return (
              <Link
                key={item.id}
                href={item.href ?? '#'}
                className={`${styles.subItemLink} ${isActive ? styles.active : ''}`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [openSectionId, setOpenSectionId] = useState<string | null>(null);
  const [sideCollapsed, setSideCollapsed] = useState(false);
  const openTimerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    clearTimeout(openTimerRef.current);

    const match = sections.find((s) =>
      s.subItems?.some(
        (item) =>
          item.href &&
          (pathname === item.href || pathname.startsWith(item.href + '/'))
      )
    );

    const targetId = match?.id ?? null;

    setOpenSectionId((prev) => {
      if (prev === targetId) return prev;
      if (prev && targetId) {
        openTimerRef.current = setTimeout(() => {
          setOpenSectionId(targetId);
        }, 300);
        return null;
      }
      return targetId;
    });

    return () => clearTimeout(openTimerRef.current);
  }, [pathname]);

  const handleToggle = (id: string) => {
    setOpenSectionId((prev) => (prev === id ? null : id));
  };

  const toggleSideNav = useCallback(() => {
    setSideCollapsed((prev) => {
      const next = !prev;
      document.documentElement.toggleAttribute('data-nav-collapsed', next);
      return next;
    });
  }, []);

  return (
    <>
      <Link href="/" className={styles.topLeftLogoLink} aria-label="WILDER WORLD">
        <Image
          src="/wilderworld-logo.png"
          alt="WILDER WORLD"
          width={34}
          height={34}
          className={styles.topRightLogo}
          priority
        />
      </Link>
      <Topbar
        title={
          <Link href="/" className={styles.titleLink}>
            WILDER WORLD
          </Link>
        }
        className={styles.siteTopbar}
        actions={
          <div className={styles.topRightActions}>
            <Link href="/login" className={`${styles.devButton} ${styles.loginButton}`}>
              LOGIN
            </Link>
            <Link href="/game" className={styles.devButton}>
              BOOTLOADER
            </Link>
          </div>
        }
      />
      <nav className={`${styles.sideNav} ${sideCollapsed ? styles.sideNavCollapsed : ''}`}>
        {sections.map((section) => (
          <AccordionSection
            key={section.id}
            section={section}
            isOpen={openSectionId === section.id}
            onToggle={() => handleToggle(section.id)}
            pathname={pathname}
          />
        ))}
      </nav>
      <BottomWidget collapsed={sideCollapsed} onToggle={toggleSideNav} />
    </>
  );
}
