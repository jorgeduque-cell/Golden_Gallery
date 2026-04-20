// src/context/CartProvider.tsx
// Global cart context that wraps the app.

import { createContext, useContext } from 'react';
import type { CartContextValue } from '../types/cart.types';
import { useCart } from '../hooks/useCart';

const CartContext = createContext<CartContextValue | null>(null);

/**
 * Provides cart state and actions to the entire app.
 * Must wrap the component tree in App.tsx.
 */
export function CartProvider({ children }: { children: React.ReactNode }) {
  const cart = useCart();

  return (
    <CartContext.Provider value={cart}>
      {children}
    </CartContext.Provider>
  );
}

/**
 * Hook to consume cart context.
 * Must be used inside a CartProvider.
 *
 * @throws Error if used outside of CartProvider
 */
export function useCartContext(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error(
      'useCartContext debe usarse dentro de un <CartProvider>. Asegúrate de envolver tu app con <CartProvider>.'
    );
  }
  return context;
}
