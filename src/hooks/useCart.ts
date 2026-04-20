// src/hooks/useCart.ts
// Core cart logic with useReducer and localStorage persistence.

import { useReducer, useEffect, useCallback, useMemo } from 'react';
import type { Product } from '../data/products';
import type { CartItem, CartState, CartActions } from '../types/cart.types';
import { buildWhatsAppCheckoutUrl } from '../utils/whatsapp.utils';

/** LocalStorage key for persisting cart state */
const STORAGE_KEY = 'golden_gallery_cart';

/** Maximum quantity allowed per item */
const MAX_QUANTITY_PER_ITEM = 10;

// ── Reducer ──────────────────────────────────────────────

type CartAction =
  | { type: 'ADD_ITEM'; product: Product }
  | { type: 'REMOVE_ITEM'; productId: string }
  | { type: 'UPDATE_QUANTITY'; productId: string; quantity: number }
  | { type: 'CLEAR_CART' }
  | { type: 'HYDRATE'; items: CartItem[] };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingIndex = state.items.findIndex(
        (item) => item.product.id === action.product.id
      );

      let newItems: CartItem[];

      if (existingIndex >= 0) {
        // Increment quantity (capped at MAX_QUANTITY_PER_ITEM)
        newItems = state.items.map((item, index) =>
          index === existingIndex
            ? {
                ...item,
                quantity: Math.min(item.quantity + 1, MAX_QUANTITY_PER_ITEM),
              }
            : item
        );
      } else {
        // Add new item
        newItems = [...state.items, { product: action.product, quantity: 1 }];
      }

      return {
        items: newItems,
        totalItems: newItems.reduce((sum, item) => sum + item.quantity, 0),
      };
    }

    case 'REMOVE_ITEM': {
      const newItems = state.items.filter(
        (item) => item.product.id !== action.productId
      );
      return {
        items: newItems,
        totalItems: newItems.reduce((sum, item) => sum + item.quantity, 0),
      };
    }

    case 'UPDATE_QUANTITY': {
      if (action.quantity <= 0) {
        // Remove item if quantity is 0 or negative
        const newItems = state.items.filter(
          (item) => item.product.id !== action.productId
        );
        return {
          items: newItems,
          totalItems: newItems.reduce((sum, item) => sum + item.quantity, 0),
        };
      }

      const cappedQuantity = Math.min(action.quantity, MAX_QUANTITY_PER_ITEM);
      const newItems = state.items.map((item) =>
        item.product.id === action.productId
          ? { ...item, quantity: cappedQuantity }
          : item
      );

      return {
        items: newItems,
        totalItems: newItems.reduce((sum, item) => sum + item.quantity, 0),
      };
    }

    case 'CLEAR_CART':
      return { items: [], totalItems: 0 };

    case 'HYDRATE':
      return {
        items: action.items,
        totalItems: action.items.reduce((sum, item) => sum + item.quantity, 0),
      };

    default:
      return state;
  }
}

// ── Persistence ──────────────────────────────────────────

function loadCartFromStorage(): CartItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function saveCartToStorage(items: CartItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    console.warn('[Cart] No se pudo guardar el carrito en localStorage.');
  }
}

// ── Hook ─────────────────────────────────────────────────

const INITIAL_STATE: CartState = { items: [], totalItems: 0 };

/**
 * Custom hook for cart management.
 * Provides state + actions with localStorage persistence.
 */
export function useCart(): CartState & CartActions {
  const [state, dispatch] = useReducer(cartReducer, INITIAL_STATE);

  // Hydrate from localStorage on mount
  useEffect(() => {
    const savedItems = loadCartFromStorage();
    if (savedItems.length > 0) {
      dispatch({ type: 'HYDRATE', items: savedItems });
    }
  }, []);

  // Persist to localStorage on state change
  useEffect(() => {
    saveCartToStorage(state.items);
  }, [state.items]);

  const addItem = useCallback((product: Product) => {
    dispatch({ type: 'ADD_ITEM', product });
  }, []);

  const removeItem = useCallback((productId: string) => {
    dispatch({ type: 'REMOVE_ITEM', productId });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', productId, quantity });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const getWhatsAppCheckoutUrl = useCallback(() => {
    return buildWhatsAppCheckoutUrl(state.items);
  }, [state.items]);

  return useMemo(
    () => ({
      ...state,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      getWhatsAppCheckoutUrl,
    }),
    [state, addItem, removeItem, updateQuantity, clearCart, getWhatsAppCheckoutUrl]
  );
}
