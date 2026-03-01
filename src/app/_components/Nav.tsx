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
  { id: 'drops', label: 'Drops', href: '/drops' },
  { id: 'packs', label: 'Packs', href: '/packs' },
  { id: 'collections', label: 'Collections', href: '/collections' },
  {
    id: 'wilder-world',
    label: 'Wilder World:',
    subItems: [
      { id: 'wilder-world-game', label: 'Game', href: '/game' },
      { id: 'wilder-world-city-of-wiami', label: 'City of Wiami', href: '/city-of-wiami' },
      { id: 'wilder-world-characters', label: 'Characters', href: '/characters' },
      { id: 'wilder-world-art', label: 'Art', href: '/art' },
    ],
  },
  {
    id: 'project',
    label: 'Project:',
    subItems: [
      { id: 'project-vision-paper', label: 'Vision Paper', href: '/vision-paper' },
      { id: 'project-wiki', label: 'Wiki', href: '/wiki' },
      { id: 'project-legal', label: 'Legal', href: '/legal' },
    ],
  },
  {
    id: 'exchanges',
    label: 'Exchanges:',
    subItems: [
      { id: 'exchange-uniswap', label: 'Uniswap', href: '/uniswap' },
      { id: 'exchange-gate', label: 'Gate', href: '/gate' },
      { id: 'exchange-kucoin', label: 'Kucoin', href: '/kucoin' },
    ],
  },
  { id: 'news', label: 'NEWS', href: '/news' },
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
      <Topbar
        title={
          <Link href="/" className={styles.titleLink}>
            Wilder World
          </Link>
        }
        className={styles.siteTopbar}
        actions={
          <Link href="/" className={styles.topRightLogoLink} aria-label="Wilder World">
            <Image
              src="/wilderworld-logo.png"
              alt="Wilder World logo"
              width={42}
              height={42}
              className={styles.topRightLogo}
              priority
            />
          </Link>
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
