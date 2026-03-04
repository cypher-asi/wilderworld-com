'use client';

import { useCallback, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Droplets,
  Gamepad2,
  Compass,
  ArrowLeftRight,
  Package,
  Swords,
  Settings,
  ChevronLeft,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { BottomWidget } from '../BottomWidget';
import styles from './Nav.module.css';

interface SidebarItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
}

const sidebarItems: SidebarItem[] = [
  { id: 'drip', label: 'Drip', href: '/', icon: Droplets },
  { id: 'explore', label: 'Explore', href: '/explore', icon: Compass },
  { id: 'play', label: 'Play', href: '/play', icon: Gamepad2 },
  { id: 'trade', label: 'Trade', href: '/trade', icon: ArrowLeftRight },
  { id: 'inventory', label: 'Inventory', href: '/inventory', icon: Package },
  { id: 'character', label: 'Character', href: '/character', icon: Swords },
  { id: 'settings', label: 'Settings', href: '/settings', icon: Settings },
];

export function Nav() {
  const pathname = usePathname();
  const [sideCollapsed, setSideCollapsed] = useState(false);

  const toggleSideNav = useCallback(() => {
    setSideCollapsed((prev) => {
      const next = !prev;
      document.documentElement.toggleAttribute('data-nav-collapsed', next);
      return next;
    });
  }, []);

  return (
    <>
      <aside className={`${styles.sidebar} ${sideCollapsed ? styles.sidebarCollapsed : ''}`}>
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
        <nav className={styles.sideNav}>
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(item.href + '/');
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`${styles.sideNavItem} ${isActive ? styles.sideNavItemActive : ''}`}
              >
                <Icon size={22} strokeWidth={isActive ? 2.4 : 1.8} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <BottomWidget collapsed={sideCollapsed} />
      </aside>
      <button
        className={`${styles.collapseToggle} ${sideCollapsed ? styles.collapseToggleAlone : ''}`}
        onClick={toggleSideNav}
        aria-label={sideCollapsed ? 'Expand side menu' : 'Collapse side menu'}
      >
        <ChevronLeft
          size={14}
          className={`${styles.collapseToggleIcon} ${sideCollapsed ? styles.collapseToggleIconCollapsed : ''}`}
        />
      </button>
      <div className={styles.topRightActions}>
        <Link href="/mint" className={styles.devButton}>
          MINT
        </Link>
      </div>
    </>
  );
}
