// src/data/collections.ts
// Collection theme definitions with cultural theming data.

import { PRODUCT_CATALOG } from './products';
import type { Product } from './products';

/** Unique key for each collection */
export type CollectionKey = 'america' | 'europa' | 'exclusivo';

/** Theme configuration for a collection — drives UI colors and styling */
export interface CollectionTheme {
  /** CSS background for the full-page showcase */
  background: string;
  /** Accent color (hex) */
  accent: string;
  /** Secondary accent */
  accentLight: string;
  /** Text color for headings */
  headingColor: string;
  /** Text color for body */
  bodyColor: string;
  /** Card background */
  cardBg: string;
  /** Card border */
  cardBorder: string;
}

/** Full collection definition */
export interface CollectionDef {
  key: CollectionKey;
  /** Display name (matches catalog.json "collection" field) */
  catalogName: string;
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  theme: CollectionTheme;
  /** Cultural badges / features shown in the hero */
  features: { label: string; detail: string }[];
}

/** Collection definitions — ordered by display priority */
export const COLLECTION_DEFS: CollectionDef[] = [
  {
    key: 'america',
    catalogName: 'América',
    title: 'América',
    subtitle: 'El Espíritu del Continente',
    description:
      'Inspirada en las culturas ancestrales de América, esta colección captura la fuerza de los motivos precolombinos, la calidez de las tierras mexicanas y la riqueza de las piedras turquesas naturales.',
    heroImage: '/collection-america.png',
    theme: {
      background: 'linear-gradient(135deg, #1a0f07 0%, #2d1810 30%, #1a1208 60%, #0d0a06 100%)',
      accent: '#D4883A',
      accentLight: '#E8A85C',
      headingColor: '#F5DEB3',
      bodyColor: 'rgba(245,222,179,0.6)',
      cardBg: 'rgba(212,136,58,0.06)',
      cardBorder: 'rgba(212,136,58,0.2)',
    },
    features: [
      { label: 'Herencia', detail: 'Motivos precolombinos' },
      { label: 'Piedras', detail: 'Turquesa y aguamarina' },
      { label: 'Origen', detail: 'Artesanía latina' },
    ],
  },
  {
    key: 'europa',
    catalogName: 'Europa',
    title: 'Europa',
    subtitle: 'Elegancia del Viejo Mundo',
    description:
      'La sofisticación europea transformada en joyería. Filigranas italianas, el minimalismo escandinavo y la precisión de la alta joyería se entrelazan en piezas que trascienden el tiempo.',
    heroImage: '/collection-europa.png',
    theme: {
      background: 'linear-gradient(135deg, #0a0c14 0%, #111528 30%, #0d1020 60%, #080a12 100%)',
      accent: '#8B9DC3',
      accentLight: '#A8B8D8',
      headingColor: '#E8ECF4',
      bodyColor: 'rgba(232,236,244,0.5)',
      cardBg: 'rgba(139,157,195,0.06)',
      cardBorder: 'rgba(139,157,195,0.2)',
    },
    features: [
      { label: 'Estilo', detail: 'Filigrana italiana' },
      { label: 'Gemas', detail: 'Topacio y diamante' },
      { label: 'Arte', detail: 'Art Déco & clásico' },
    ],
  },
  {
    key: 'exclusivo',
    catalogName: 'Exclusivo',
    title: 'Exclusivo',
    subtitle: 'Edición Limitada · Piezas Únicas',
    description:
      'Nuestra colección más selecta. Cada pieza es una obra maestra irrepetible, creada para quienes buscan lo extraordinario. Diamantes, brillantes y diseños que desafían la convención.',
    heroImage: '/collection-exclusivo.png',
    theme: {
      background: 'linear-gradient(135deg, #0A0A0A 0%, #141414 30%, #0d0d0d 60%, #050505 100%)',
      accent: '#D4AF37',
      accentLight: '#E8C84A',
      headingColor: '#FFFFFF',
      bodyColor: 'rgba(255,255,255,0.5)',
      cardBg: 'rgba(212,175,55,0.04)',
      cardBorder: 'rgba(212,175,55,0.2)',
    },
    features: [
      { label: 'Categoría', detail: 'Edición limitada' },
      { label: 'Gemas', detail: 'Brillantes y zafiros' },
      { label: 'Diseño', detail: 'Piezas únicas' },
    ],
  },
];

/** Get a collection definition by key */
export function getCollectionDef(key: CollectionKey): CollectionDef {
  const def = COLLECTION_DEFS.find((c) => c.key === key);
  if (!def) throw new Error(`[Collections] colección "${key}" no encontrada.`);
  return def;
}

/** Get products that belong to a specific collection */
export function getCollectionProducts(key: CollectionKey): Product[] {
  const def = getCollectionDef(key);
  return PRODUCT_CATALOG.filter((p) => p.collection === def.catalogName);
}
