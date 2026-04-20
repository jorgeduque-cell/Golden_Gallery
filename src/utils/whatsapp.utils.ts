// src/utils/whatsapp.utils.ts
// Pure utility to generate WhatsApp checkout URLs.
// No side effects — just string formatting.

import type { CartItem } from '../types/cart.types';

/** WhatsApp number for Golden Gallery (Colombia) — without + or spaces */
const WHATSAPP_NUMBER = '573228867870';

/**
 * Builds a WhatsApp checkout URL with a pre-formatted order message.
 *
 * The generated message includes:
 * - A header with the store name
 * - Each item with quantity, name, and reference code
 * - Total item count
 * - A friendly greeting
 *
 * @param items - Cart items to include in the order
 * @returns Full `https://wa.me/` URL with encoded message
 *
 * @example
 * ```
 * const url = buildWhatsAppCheckoutUrl([
 *   { product: { name: 'Aretes', referenceCode: 'GG-ART-001', ... }, quantity: 2 }
 * ]);
 * // => "https://wa.me/573228867870?text=..."
 * ```
 */
export function buildWhatsAppCheckoutUrl(items: CartItem[]): string {
  if (items.length === 0) return `https://wa.me/${WHATSAPP_NUMBER}`;

  const itemLines = items.map(
    (item) =>
      `${item.quantity}x ${item.product.name} (Ref: ${item.product.referenceCode})`
  );

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  const message = [
    '🛍️ *Pedido Golden Gallery*',
    '',
    ...itemLines,
    '',
    `Total de artículos: ${totalItems}`,
    '',
    '¡Hola! Me gustaría consultar sobre estos productos. 💛',
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
