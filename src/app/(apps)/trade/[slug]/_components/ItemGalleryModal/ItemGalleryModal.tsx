'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, X, BadgeCheck, Diamond } from 'lucide-react';
import type { CollectionItem, Collection } from '../../../_data/collections';
import styles from './ItemGalleryModal.module.css';

type Tab = 'details' | 'orders' | 'activity';

interface ItemGalleryModalProps {
  items: CollectionItem[];
  selectedIndex: number;
  collection: Collection;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function ItemGalleryModal({
  items,
  selectedIndex,
  collection,
  onClose,
  onNavigate,
}: ItemGalleryModalProps) {
  const [activeTab, setActiveTab] = useState<Tab>('details');
  const thumbStripRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const item = items[selectedIndex];
  const hasPrev = selectedIndex > 0;
  const hasNext = selectedIndex < items.length - 1;

  const goPrev = useCallback(() => {
    if (hasPrev) onNavigate(selectedIndex - 1);
  }, [hasPrev, onNavigate, selectedIndex]);

  const goNext = useCallback(() => {
    if (hasNext) onNavigate(selectedIndex + 1);
  }, [hasNext, onNavigate, selectedIndex]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, goPrev, goNext]);

  useEffect(() => {
    const strip = thumbStripRef.current;
    if (!strip) return;
    const active = strip.children[selectedIndex] as HTMLElement | undefined;
    if (active) {
      active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [selectedIndex]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  if (!item) return null;

  const usdEstimate = item.listed && item.price
    ? `$${(parseFloat(item.price) * 2000).toFixed(2)}`
    : null;

  const modal = (
    <div className={styles.overlay} ref={overlayRef} onClick={handleOverlayClick}>
      <div className={styles.modal} role="dialog" aria-label={item.name}>
        {/* Top bar: nav arrows + thumbnail strip + close */}
        <div className={styles.topBar}>
          <button className={styles.navBtn} onClick={goPrev} disabled={!hasPrev} aria-label="Previous item">
            <ArrowLeft size={14} />
          </button>

          <div className={styles.thumbStrip} ref={thumbStripRef}>
            {items.map((it, i) => (
              <div
                key={it.id}
                className={`${styles.thumbItem} ${i === selectedIndex ? styles.thumbItemActive : ''}`}
                style={{ background: it.bgColor }}
                onClick={() => onNavigate(i)}
                role="button"
                tabIndex={-1}
              >
                <span className={styles.thumbLetter}>{it.name[0]}</span>
              </div>
            ))}
          </div>

          <button className={styles.navBtn} onClick={goNext} disabled={!hasNext} aria-label="Next item">
            <ArrowRight size={14} />
          </button>

          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
            <X size={14} />
          </button>
        </div>

        {/* Main content */}
        <div className={styles.mainContent}>
          {/* Left: preview */}
          <div className={styles.previewPanel}>
            <div className={styles.previewInner} style={{ background: item.bgColor }}>
              <span className={styles.previewLetter}>{item.name[0]}</span>
            </div>
          </div>

          {/* Right: details */}
          <div className={styles.detailPanel}>
            <div className={styles.detailInner}>
              <div>
                <h2 className={styles.itemName}>{item.name}</h2>
                <div className={styles.metaRow}>
                  <span className={styles.collectionName}>
                    {collection.name}
                    {collection.verified && <BadgeCheck size={12} className={styles.verifiedIcon} />}
                  </span>
                  <span className={styles.ownerLabel}>
                    Owned by <span className={styles.ownerAddr}>{item.owner}</span>
                  </span>
                </div>
              </div>

              <div className={styles.badges}>
                <span className={styles.badge}>ERC721</span>
                <span className={styles.badge}>Ethereum</span>
              </div>

              <div className={styles.statsRow}>
                <div className={styles.statCell}>
                  <span className={styles.statCellLabel}>Top Offer</span>
                  <span className={styles.statCellValue}>
                    {item.topOffer
                      ? <>{item.topOffer} <span className={styles.statCellSuffix}>WETH</span></>
                      : '--'}
                  </span>
                </div>
                <div className={styles.statCell}>
                  <span className={styles.statCellLabel}>Collection Floor</span>
                  <span className={styles.statCellValue}>
                    {collection.floorPrice} <span className={styles.statCellSuffix}>{collection.currency}</span>
                  </span>
                </div>
                <div className={styles.statCell}>
                  <span className={styles.statCellLabel}>Rarity</span>
                  <span className={styles.statCellValue}>#{item.rarityRank.toLocaleString()}</span>
                </div>
                <div className={styles.statCell}>
                  <span className={styles.statCellLabel}>Last Sale</span>
                  <span className={styles.statCellValue}>
                    {item.lastSale
                      ? <>{item.lastSale} <span className={styles.statCellSuffix}>WETH</span></>
                      : '--'}
                  </span>
                </div>
              </div>

              {item.listed && item.price ? (
                <div className={styles.priceSection}>
                  <span className={styles.priceLabel}>Buy for</span>
                  <div className={styles.priceValue}>
                    {item.price} <span className={styles.priceCurrency}>{item.currency}</span>
                    {usdEstimate && <span className={styles.priceUsd}>({usdEstimate})</span>}
                  </div>
                  <div className={styles.priceButtons}>
                    <button className={styles.buyBtn} type="button">Buy now</button>
                    <button className={styles.offerBtn} type="button">Make offer</button>
                  </div>
                </div>
              ) : (
                <div className={styles.priceSection}>
                  <span className={styles.notListedMsg}>This item is not currently listed</span>
                  <div className={styles.priceButtons}>
                    <button className={styles.offerBtn} type="button" style={{ gridColumn: '1 / -1' }}>
                      Make offer
                    </button>
                  </div>
                </div>
              )}

              <div className={styles.tabs}>
                {(['details', 'orders', 'activity'] as Tab[]).map((t) => (
                  <button
                    key={t}
                    className={`${styles.tab} ${activeTab === t ? styles.tabActive : ''}`}
                    onClick={() => setActiveTab(t)}
                    type="button"
                  >
                    {t[0].toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>

              {activeTab === 'details' && (
                <div className={styles.traitsSection}>
                  <div className={styles.traitsHeader}>
                    <span className={styles.traitsTitle}>
                      <Diamond size={14} />
                      Traits
                    </span>
                    <span className={styles.traitsCount}>TRAITS {item.traits.length}</span>
                  </div>
                  <div className={styles.traitsGrid}>
                    {item.traits.map((trait) => (
                      <div key={trait.label} className={styles.traitCard}>
                        <span className={styles.traitLabel}>{trait.label}</span>
                        <span className={styles.traitValue}>{trait.value}</span>
                        <div className={styles.traitMeta}>
                          <span className={styles.traitCountPill}>
                            {trait.count.toLocaleString()} {trait.percent}
                          </span>
                          <span className={styles.traitFloor}>{trait.floor} ETH</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'orders' && (
                <div className={styles.tabPlaceholder}>No orders yet</div>
              )}

              {activeTab === 'activity' && (
                <div className={styles.tabPlaceholder}>No activity yet</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}
