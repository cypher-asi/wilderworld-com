'use client';

import { useCallback, useState } from 'react';
import { Swords, Car, PawPrint, Footprints, Home, Gem } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { ItemSelector } from '@/app/_shared/ItemSelector';
import type { SelectableItem } from '@/app/_shared/ItemSelector';
import { ItemInspector } from './_components/ItemInspector';
import styles from './page.module.css';

export interface InventoryItem extends SelectableItem {
  collection: string;
  type: string;
  stats: { label: string; value: string }[];
}

const GRID_SLOTS = 48;

const filterCategories = [
  { id: 'all', label: 'All' },
  { id: 'Weapon', label: 'Weapons' },
  { id: 'Vehicle', label: 'Vehicles' },
  { id: 'Creature', label: 'Creatures' },
  { id: 'Sneaker', label: 'Sneakers' },
  { id: 'Property', label: 'Properties' },
  { id: 'Resource', label: 'Resources' },
] as const;

type FilterId = (typeof filterCategories)[number]['id'];

interface BackpackSlotDef {
  type: string;
  label: string;
  icon: LucideIcon;
}

const backpackSlots: BackpackSlotDef[] = [
  { type: 'Weapon', label: 'Weapon', icon: Swords },
  { type: 'Vehicle', label: 'Vehicle', icon: Car },
  { type: 'Creature', label: 'Creature', icon: PawPrint },
  { type: 'Sneaker', label: 'Sneaker', icon: Footprints },
  { type: 'Property', label: 'Property', icon: Home },
  { type: 'Resource', label: 'Resource', icon: Gem },
];

const items: InventoryItem[] = [
  {
    id: 'ww-1',
    name: 'Neon Drifter',
    collection: 'Wilder Wheels',
    rarity: 'legendary',
    type: 'Vehicle',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Speed', value: '98' },
      { label: 'Handling', value: '85' },
      { label: 'Boost', value: '92' },
    ],
  },
  {
    id: 'ww-2',
    name: 'Shadow Cruiser',
    collection: 'Wilder Wheels',
    rarity: 'epic',
    type: 'Vehicle',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Speed', value: '88' },
      { label: 'Handling', value: '91' },
      { label: 'Boost', value: '76' },
    ],
  },
  {
    id: 'wk-1',
    name: 'Air Max Wilder',
    collection: 'Wilder Kicks',
    rarity: 'rare',
    type: 'Sneaker',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Agility', value: '+12' },
      { label: 'Style', value: '74' },
    ],
  },
  {
    id: 'wk-2',
    name: 'Midnight Runner',
    collection: 'Wilder Kicks',
    rarity: 'uncommon',
    type: 'Sneaker',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Agility', value: '+8' },
      { label: 'Style', value: '56' },
    ],
  },
  {
    id: 'wc-1',
    name: 'Wiami Penthouse',
    collection: 'Wilder Cribs',
    rarity: 'legendary',
    type: 'Property',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Size', value: '2,400 sqft' },
      { label: 'District', value: 'Downtown' },
      { label: 'Capacity', value: '8' },
    ],
  },
  {
    id: 'wc-2',
    name: 'Beach Bungalow',
    collection: 'Wilder Cribs',
    rarity: 'rare',
    type: 'Property',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Size', value: '1,100 sqft' },
      { label: 'District', value: 'Shoreline' },
      { label: 'Capacity', value: '4' },
    ],
  },
  {
    id: 'wb-1',
    name: 'Cyber Panther',
    collection: 'Wilder Beasts',
    rarity: 'epic',
    type: 'Creature',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Power', value: '82' },
      { label: 'Loyalty', value: '95' },
      { label: 'Stamina', value: '78' },
    ],
  },
  {
    id: 'wb-2',
    name: 'Storm Hawk',
    collection: 'Wilder Beasts',
    rarity: 'rare',
    type: 'Creature',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Power', value: '68' },
      { label: 'Loyalty', value: '72' },
      { label: 'Stamina', value: '90' },
    ],
  },
  {
    id: 'ww-3',
    name: 'Street Phantom',
    collection: 'Wilder Wheels',
    rarity: 'common',
    type: 'Vehicle',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Speed', value: '62' },
      { label: 'Handling', value: '70' },
      { label: 'Boost', value: '55' },
    ],
  },
  {
    id: 'wk-3',
    name: 'Blaze High-Top',
    collection: 'Wilder Kicks',
    rarity: 'epic',
    type: 'Sneaker',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Agility', value: '+15' },
      { label: 'Style', value: '88' },
    ],
  },
  {
    id: 'wa-1',
    name: 'Plasma Blade',
    collection: 'Wilder Arms',
    rarity: 'legendary',
    type: 'Weapon',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Damage', value: '145' },
      { label: 'Range', value: 'Melee' },
      { label: 'Fire Rate', value: 'N/A' },
    ],
  },
  {
    id: 'wa-2',
    name: 'Volt Rifle',
    collection: 'Wilder Arms',
    rarity: 'rare',
    type: 'Weapon',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Damage', value: '78' },
      { label: 'Range', value: 'Long' },
      { label: 'Fire Rate', value: '2.4/s' },
    ],
  },
  {
    id: 'wc-3',
    name: 'Loft 404',
    collection: 'Wilder Cribs',
    rarity: 'uncommon',
    type: 'Property',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Size', value: '680 sqft' },
      { label: 'District', value: 'Midtown' },
      { label: 'Capacity', value: '2' },
    ],
  },
  {
    id: 'wb-3',
    name: 'Ember Fox',
    collection: 'Wilder Beasts',
    rarity: 'common',
    type: 'Creature',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Power', value: '42' },
      { label: 'Loyalty', value: '88' },
      { label: 'Stamina', value: '60' },
    ],
  },
  {
    id: 'wk-4',
    name: 'Stealth Lows',
    collection: 'Wilder Kicks',
    rarity: 'common',
    type: 'Sneaker',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Agility', value: '+4' },
      { label: 'Style', value: '38' },
    ],
  },
  {
    id: 'wa-3',
    name: 'Arc Pistol',
    collection: 'Wilder Arms',
    rarity: 'uncommon',
    type: 'Weapon',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Damage', value: '52' },
      { label: 'Range', value: 'Short' },
      { label: 'Fire Rate', value: '4.8/s' },
    ],
  },
  {
    id: 'ww-4',
    name: 'Turbo Sled',
    collection: 'Wilder Wheels',
    rarity: 'uncommon',
    type: 'Vehicle',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Speed', value: '74' },
      { label: 'Handling', value: '66' },
      { label: 'Boost', value: '80' },
    ],
  },
  {
    id: 'wb-4',
    name: 'Void Serpent',
    collection: 'Wilder Beasts',
    rarity: 'legendary',
    type: 'Creature',
    bgColor: '#1a1a1a',
    stats: [
      { label: 'Power', value: '99' },
      { label: 'Loyalty', value: '60' },
      { label: 'Stamina', value: '95' },
    ],
  },
];

export default function InventoryPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');
  const [equipped, setEquipped] = useState<Record<string, string>>({});

  const selectedItem = items.find((i) => i.id === selectedId) ?? null;
  const equippedIds = new Set(Object.values(equipped));

  const filtered = activeFilter === 'all'
    ? items
    : items.filter((i) => i.type === activeFilter);

  const emptySlots = Math.max(0, GRID_SLOTS - filtered.length);

  const handleBackpackClick = useCallback(
    (slotType: string) => {
      if (equipped[slotType]) {
        setEquipped((prev) => {
          const next = { ...prev };
          delete next[slotType];
          return next;
        });
        return;
      }
      if (selectedItem && selectedItem.type === slotType) {
        setEquipped((prev) => ({ ...prev, [slotType]: selectedItem.id }));
        setSelectedId(null);
      }
    },
    [equipped, selectedItem],
  );

  return (
    <div className={styles.page}>
      <ItemInspector item={selectedItem} />
      <div className={styles.content}>
        <h2 className={styles.sectionTitle}>Inventory</h2>
        <div className={styles.filters} role="tablist">
          {filterCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === cat.id}
              className={`${styles.filterButton} ${activeFilter === cat.id ? styles.filterActive : ''}`}
              onClick={() => {
                setActiveFilter(cat.id);
                setSelectedId(null);
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <ItemSelector
          items={filtered}
          selectedId={selectedId}
          onSelect={(item) => setSelectedId(item.id === selectedId ? null : item.id)}
          variant="slot"
          emptySlots={emptySlots}
          getItemClassName={(item) => (equippedIds.has(item.id) ? styles.equipped : '')}
          renderOverlay={(item) =>
            equippedIds.has(item.id) ? <span className={styles.equippedBadge}>E</span> : null
          }
        />

        <h2 className={styles.sectionTitle}>Backpack</h2>
        <div className={styles.backpackGrid}>
          {backpackSlots.map((slot) => {
            const Icon = slot.icon;
            const equippedItem = equipped[slot.type]
              ? items.find((i) => i.id === equipped[slot.type])
              : null;
            const canEquip = !equippedItem && selectedItem?.type === slot.type;

            return (
              <button
                key={slot.type}
                type="button"
                className={`${styles.backpackSlot} ${equippedItem ? styles.backpackFilled : ''} ${canEquip ? styles.backpackReady : ''}`}
                onClick={() => handleBackpackClick(slot.type)}
              >
                {equippedItem ? (
                  <>
                    <span className={styles.backpackItemLetter}>{equippedItem.name[0]}</span>
                    <span className={styles.backpackItemName}>{equippedItem.name}</span>
                    <span className={styles.backpackUnequip}>Unequip</span>
                  </>
                ) : (
                  <>
                    <Icon size={20} strokeWidth={1.4} className={styles.backpackIcon} />
                    <span className={styles.backpackLabel}>{slot.label}</span>
                    {canEquip && <span className={styles.backpackEquipHint}>Equip</span>}
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
