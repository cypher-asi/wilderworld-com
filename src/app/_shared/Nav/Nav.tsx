'use client';

import { useCallback, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Topbar } from '@cypher-asi/zui';
import {
  Droplets,
  Gamepad2,
  Compass,
  ArrowLeftRight,
  Package,
  User,
  Settings,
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
  { id: 'drop', label: 'Drop', href: '/', icon: Droplets },
  { id: 'play', label: 'Play', href: '/play', icon: Gamepad2 },
  { id: 'explore', label: 'Explore', href: '/explore', icon: Compass },
  { id: 'trade', label: 'Trade', href: '/trade', icon: ArrowLeftRight },
  { id: 'inventory', label: 'Inventory', href: '/inventory', icon: Package },
  { id: 'profile', label: 'Profile', href: '/profile', icon: User },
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

  const isExplore = pathname === '/explore' || pathname.startsWith('/explore/');
  const isPost = pathname.startsWith('/post/');
  const hideTitle = isExplore || isPost;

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
        <BottomWidget collapsed={sideCollapsed} onToggle={toggleSideNav} />
      </aside>
      <Topbar
        title={
          !hideTitle ? (
            <Link href="/" className={styles.titleLink}>
              WILDER WORLD
            </Link>
          ) : null
        }
        className={styles.siteTopbar}
        actions={
          <div className={styles.topRightActions}>
            <Link href="/login" className={`${styles.devButton} ${styles.loginButton}`}>
              LOGIN
            </Link>
            <Link href="/game" className={styles.devButton}>
              PLAY
            </Link>
          </div>
        }
      />
    </>
  );
}
