// src/data/products.ts
// Type-safe loader that consumes catalog.json and exports only active products.
// The catalog.json file is the SINGLE SOURCE OF TRUTH for product data.

import catalogData from './catalog.json';

/**
 * Represents a product in the Golden Gallery catalog.
 * Mapped from the raw JSON structure in catalog.json.
 */
export interface Product {
  id: string;
  referenceCode: string;
  name: string;
  description: string;
  image: string;
  category: ProductCategory;
  collection?: string;
}

/** A category section with its products grouped together */
export interface CategorySection {
  category: ProductCategory;
  label: string;
  products: Product[];
}

export type ProductCategory = 'aretes' | 'anillos' | 'collares' | 'pulseras';

/** Display labels for each category (Spanish) */
const CATEGORY_LABELS: Record<ProductCategory, string> = {
  aretes: 'Aretes',
  anillos: 'Anillos',
  collares: 'Collares',
  pulseras: 'Pulseras',
};

/** Valid category values for runtime validation */
const VALID_CATEGORIES: readonly ProductCategory[] = ['aretes', 'anillos', 'collares', 'pulseras'];

/** Type guard to validate category strings from catalog.json */
function isValidCategory(value: string): value is ProductCategory {
  return (VALID_CATEGORIES as readonly string[]).includes(value);
}

/**
 * Active products from catalog.json, mapped to the Product interface.
 * Products with `active: false` or invalid categories are filtered out.
 */
export const PRODUCT_CATALOG: Product[] = catalogData.products
  .filter((p) => p.active)
  .filter((p) => {
    if (!isValidCategory(p.category)) {
      console.warn(
        `[Catalog] Categoría inválida "${p.category}" en producto "${p.id}" — omitido.`
      );
      return false;
    }
    return true;
  })
  .map((p) => ({
    id: p.id,
    referenceCode: p.ref,
    name: p.name,
    description: p.description,
    image: p.image,
    category: p.category as ProductCategory,
    collection: p.collection,
  }));

/** All unique categories that have active products */
export const CATEGORIES: ProductCategory[] = [
  ...new Set(PRODUCT_CATALOG.map((p) => p.category)),
];

/** All unique collections that have active products */
export const COLLECTIONS: string[] = [
  ...new Set(
    PRODUCT_CATALOG.map((p) => p.collection).filter(Boolean) as string[]
  ),
];

/**
 * Products grouped by category as ordered sections.
 * Each section contains a category key, label, and its products array.
 * Only includes categories that have at least 1 active product.
 */
export const CATALOG_SECTIONS: CategorySection[] = VALID_CATEGORIES
  .map((category) => ({
    category,
    label: CATEGORY_LABELS[category],
    products: PRODUCT_CATALOG.filter((p) => p.category === category),
  }))
  .filter((section) => section.products.length > 0);
