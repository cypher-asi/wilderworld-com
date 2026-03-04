'use client';

import { useState } from 'react';
import { EquipmentSlot } from './_components/EquipmentSlot';
import type { EquippedItem, SlotType } from './_components/EquipmentSlot';
import { CharacterStats } from './_components/CharacterStats';
import type { CharacterStatEntry } from './_components/CharacterStats';
import { InventoryPanel } from './_components/InventoryPanel';
import type { InventoryEntry } from './_components/InventoryPanel';
import styles from './page.module.css';

/* ─── Mock: equipped gear ─── */

type EquipmentMap = Partial<Record<SlotType, EquippedItem>>;

const equipped: EquipmentMap = {
  head: { id: 'eq-1', name: 'Neon Visor', rarity: 'epic', enhanceLevel: 7, icon: '🪖' },
  shoulders: { id: 'eq-2', name: 'Volt Pauldrons', rarity: 'rare', enhanceLevel: 2, icon: '🛡' },
  weapon: { id: 'eq-3', name: 'Plasma Blade', rarity: 'legendary', enhanceLevel: 0, icon: '⚔' },
  chest: { id: 'eq-4', name: 'Shadow Vest', rarity: 'epic', enhanceLevel: 4, icon: '🧥' },
  gloves: { id: 'eq-5', name: 'Grip Gauntlets', rarity: 'rare', enhanceLevel: 2, icon: '🧤' },
  boots: { id: 'eq-6', name: 'Drift Runners', rarity: 'uncommon', enhanceLevel: 0, icon: '👢' },
  ring: { id: 'eq-7', name: 'Cipher Ring', rarity: 'legendary', enhanceLevel: 3, icon: '💍' },
};

const slotConfig: { type: SlotType; label: string; className: string; locked?: boolean }[] = [
  { type: 'head', label: 'Head', className: 'slotHead' },
  { type: 'amulet', label: 'Amulet', className: 'slotAmulet', locked: true },
  { type: 'shoulders', label: 'Shoulders', className: 'slotShoulders' },
  { type: 'weapon', label: 'Weapon', className: 'slotWeapon' },
  { type: 'chest', label: 'Chest', className: 'slotChest' },
  { type: 'gloves', label: 'Gloves', className: 'slotGloves' },
  { type: 'ring', label: 'Ring', className: 'slotRing' },
  { type: 'boots', label: 'Boots', className: 'slotBoots' },
];

/* ─── Mock: character stats ─── */

const characterStats: CharacterStatEntry[] = [
  { label: 'Combat Power', value: 8064 },
  { label: 'Attack', value: 782 },
  { label: 'Defense', value: 2082 },
  { label: 'Critical', value: 1973 },
  { label: 'Accuracy', value: 1973 },
  { label: 'Evasion', value: 1973 },
];

/* ─── Mock: inventory items ─── */

const inventoryItems: InventoryEntry[] = [
  { id: 'inv-1', name: 'Volt Rifle', rarity: 'rare', enhanceLevel: 2, category: 'gear', icon: '🔫' },
  { id: 'inv-2', name: 'Ember Helm', rarity: 'epic', enhanceLevel: 1, category: 'gear', icon: '⛑' },
  { id: 'inv-3', name: 'Arc Shield', rarity: 'uncommon', enhanceLevel: 0, category: 'gear', icon: '🛡' },
  { id: 'inv-4', name: 'Phantom Cloak', rarity: 'legendary', enhanceLevel: 7, category: 'gear', icon: '🧥' },
  { id: 'inv-5', name: 'Nano Gloves', rarity: 'common', enhanceLevel: 0, category: 'gear', icon: '🧤' },
  { id: 'inv-6', name: 'Steel Greaves', rarity: 'rare', enhanceLevel: 1, category: 'gear', icon: '👢' },
  { id: 'inv-7', name: 'Wilder Scroll', rarity: 'epic', enhanceLevel: 0, category: 'misc', icon: '📜' },
  { id: 'inv-8', name: 'Flux Crystal', rarity: 'legendary', enhanceLevel: 0, category: 'misc', icon: '💎' },
  { id: 'inv-9', name: 'Repair Kit', rarity: 'common', enhanceLevel: 0, category: 'misc', icon: '🔧' },
  { id: 'inv-10', name: 'Health Vial', rarity: 'uncommon', enhanceLevel: 0, category: 'misc', icon: '🧪' },
  { id: 'inv-11', name: 'Mana Shard', rarity: 'rare', enhanceLevel: 0, category: 'misc', icon: '🔮' },
  { id: 'inv-12', name: 'Blaze Dagger', rarity: 'epic', enhanceLevel: 4, category: 'gear', icon: '🗡' },
  { id: 'inv-13', name: 'Dust Pouch', rarity: 'common', enhanceLevel: 0, category: 'misc', icon: '👝' },
];

export default function CharacterPage() {
  const [selectedSlot, setSelectedSlot] = useState<SlotType | null>(null);
  const [activePreset, setActivePreset] = useState(1);
  const [selectedInvId, setSelectedInvId] = useState<string | null>(null);
  const [viewAvatar, setViewAvatar] = useState(true);

  return (
    <div className={styles.page}>
      {/* ── Left: Character Area ── */}
      <div className={styles.characterArea}>
        <div className={styles.topBar}>
          <span className={styles.pageTitle}>Character</span>
          <div className={styles.currencies}>
            <span className={styles.currency}>
              <span className={`${styles.currencyIcon} ${styles.currencyWild}`}>W</span>
              12,209,943
            </span>
            <span className={styles.currency}>
              <span className={`${styles.currencyIcon} ${styles.currencyMeow}`}>M</span>
              1,209,943
            </span>
          </div>
        </div>

        <div className={styles.characterDisplay}>
          <div className={styles.avatarContainer}>
            <div className={styles.avatarRing} />
            <div className={styles.avatarPlaceholder}>
              <span className={styles.avatarSilhouette}>W</span>
            </div>

            {slotConfig.map((slot) => (
              <div
                key={slot.type}
                className={`${styles.equipSlot} ${styles[slot.className]}`}
              >
                <EquipmentSlot
                  slotType={slot.type}
                  slotLabel={slot.label}
                  item={equipped[slot.type]}
                  locked={slot.locked}
                  selected={selectedSlot === slot.type}
                  onClick={() =>
                    !slot.locked &&
                    setSelectedSlot(selectedSlot === slot.type ? null : slot.type)
                  }
                />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottomOverlay}>
          <CharacterStats
            name="SHADOWDRIFTER"
            characterClass="Assassin"
            level={52}
            xpPercent={67}
            stats={characterStats}
          />

          <div className={styles.presetRow}>
            <span className={styles.presetLabel}>Loadout</span>
            <div className={styles.presetButtons}>
              {[1, 2, 3].map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`${styles.presetBtn} ${activePreset === n ? styles.presetBtnActive : ''}`}
                  onClick={() => setActivePreset(n)}
                >
                  {n}
                </button>
              ))}
            </div>
            <label className={styles.viewAvatarToggle}>
              <input
                type="checkbox"
                checked={viewAvatar}
                onChange={(e) => setViewAvatar(e.target.checked)}
              />
              View Avatar
            </label>
          </div>
        </div>
      </div>

      {/* ── Right: Inventory Panel ── */}
      <InventoryPanel
        items={inventoryItems}
        capacity={60}
        selectedId={selectedInvId}
        onItemClick={(item) =>
          setSelectedInvId(item.id === selectedInvId ? null : item.id)
        }
      />
    </div>
  );
}
