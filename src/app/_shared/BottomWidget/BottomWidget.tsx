'use client';

import { useTheme } from '@cypher-asi/zui';
import { ChevronLeft, Sun, Moon, FileText, LogIn, PieChart } from 'lucide-react';
import Link from 'next/link';
import styles from './BottomWidget.module.css';

interface BottomWidgetProps {
  collapsed: boolean;
  onToggle: () => void;
}

function XIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function BottomWidget({ collapsed, onToggle }: BottomWidgetProps) {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const hiddenClass = collapsed ? styles.iconBtnHidden : '';

  return (
    <div className={styles.widgetWrap}>
      <Link
        href="/login"
        className={`${styles.loginBtn} ${collapsed ? styles.loginBtnHidden : ''}`}
        aria-label="Login"
      >
        <LogIn size={12} />
        <span>LOGIN</span>
      </Link>
      <div className={`${styles.widget} ${collapsed ? styles.widgetCollapsed : ''}`}>
        <button
          className={styles.toggleBtn}
          onClick={onToggle}
          aria-label={collapsed ? 'Expand side menu' : 'Collapse side menu'}
        >
          <ChevronLeft
            size={14}
            className={`${styles.toggleIcon} ${collapsed ? styles.toggleIconCollapsed : ''}`}
          />
        </button>
        <Link
          href="/docs"
          className={`${styles.iconBtn} ${hiddenClass}`}
          aria-label="Docs"
        >
          <FileText size={13} />
        </Link>
        <Link
          href="/dashboard"
          className={`${styles.iconBtn} ${hiddenClass}`}
          aria-label="Dashboard"
        >
          <PieChart size={13} />
        </Link>
        <a
          href="https://x.com/wilderworld"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.iconBtn} ${hiddenClass}`}
          aria-label="@wilderworld"
        >
          <XIcon />
        </a>
        <button
          className={`${styles.iconBtn} ${hiddenClass}`}
          onClick={toggleTheme}
          aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {resolvedTheme === 'dark' ? <Sun size={13} /> : <Moon size={13} />}
        </button>
      </div>
      <a
        href="https://wilderworld.com"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.projectLabel}
        aria-label="Visit A CYPHER PROJECT"
      >
        A CYPHER PROJECT
      </a>
    </div>
  );
}
