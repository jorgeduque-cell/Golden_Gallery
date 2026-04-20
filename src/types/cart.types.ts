// src/types/cart.types.ts
// Strict types for the shopping cart system.

import type { Product } from '../data/products';

/**
 * Represents a single item in the cart.
 * Combines a Product reference with its selected quantity.
 */
export interface CartItem {
  product: Product;
  quantity: number;
}

/**
 * The complete state of the shopping cart.
 */
export interface CartState {
  items: CartItem[];
  totalItems: number;
}

/**
 * Actions available to manipulate the cart.
 */
export interface CartActions {
  /** Add a product to the cart (increments quantity if already present) */
  addItem: (product: Product) => void;
  /** Remove a product entirely from the cart */
  removeItem: (productId: string) => void;
  /** Set a specific quantity for a product (removes if quantity <= 0) */
  updateQuantity: (productId: string, quantity: number) => void;
  /** Empty the entire cart */
  clearCart: () => void;
  /** Generate the WhatsApp checkout URL with the current cart items */
  getWhatsAppCheckoutUrl: () => string;
}

/**
 * Combined type for cart context consumers.
 * Provides both state and actions in a single object.
 */
export type CartContextValue = CartState & CartActions;
