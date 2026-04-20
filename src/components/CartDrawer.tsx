// src/components/CartDrawer.tsx
// Slide-out cart drawer with product list and WhatsApp checkout CTA.

import { X, Minus, Plus, Trash2, ShoppingBag, MessageCircle } from 'lucide-react';
import { useCartContext } from '../context/CartProvider';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, totalItems, removeItem, updateQuantity, clearCart, getWhatsAppCheckoutUrl } =
    useCartContext();

  const handleCheckout = () => {
    const url = getWhatsAppCheckoutUrl();
    window.open(url, '_blank');
    clearCart();
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-50 shadow-2xl transition-transform duration-500 ease-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-black/10">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-gold" />
            <h2 className="font-display text-xl text-black">
              Tu Carrito
            </h2>
            {totalItems > 0 && (
              <span className="bg-gold text-white text-xs font-body px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center text-black/40 hover:text-black transition-colors"
            aria-label="Cerrar carrito"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Content */}
        {items.length === 0 ? (
          /* Empty State */
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="w-20 h-20 rounded-full bg-neutral-100 flex items-center justify-center mb-6">
              <ShoppingBag className="w-8 h-8 text-black/20" />
            </div>
            <h3 className="font-display text-xl text-black mb-2">
              Tu carrito está vacío
            </h3>
            <p className="font-body text-sm text-black/50 mb-8">
              Explora nuestro catálogo y agrega piezas únicas.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-black text-white font-body text-sm tracking-wider uppercase hover:bg-gold transition-colors duration-300"
            >
              Ver Catálogo
            </button>
          </div>
        ) : (
          <>
            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 p-3 bg-neutral-50 rounded-lg group"
                  >
                    {/* Product Image */}
                    <div className="w-20 h-24 flex-shrink-0 overflow-hidden bg-neutral-100 rounded">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display text-sm text-black leading-tight truncate">
                        {item.product.name}
                      </h4>
                      <p className="font-body text-xs text-black/40 mt-0.5">
                        Ref: {item.product.referenceCode}
                      </p>
                      <p className="font-body text-xs text-black/40">
                        {item.product.category}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            className="w-7 h-7 flex items-center justify-center border border-black/10 text-black/50 hover:border-black/30 hover:text-black transition-all rounded"
                            aria-label="Reducir cantidad"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-body text-sm text-black w-6 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            className="w-7 h-7 flex items-center justify-center border border-black/10 text-black/50 hover:border-black/30 hover:text-black transition-all rounded"
                            aria-label="Aumentar cantidad"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-black/20 hover:text-red-500 transition-colors"
                          aria-label="Eliminar producto"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="border-t border-black/10 px-6 py-5 space-y-3">
              {/* Summary */}
              <div className="flex justify-between items-center mb-2">
                <span className="font-body text-sm text-black/60">
                  Total de artículos
                </span>
                <span className="font-display text-lg text-black">
                  {totalItems}
                </span>
              </div>

              {/* WhatsApp CTA */}
              <button
                onClick={handleCheckout}
                className="w-full py-4 bg-[#25D366] text-white font-body text-sm tracking-wider uppercase flex items-center justify-center gap-3 hover:bg-[#20BD5A] transition-colors duration-300 rounded-lg shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Enviar Pedido por WhatsApp</span>
              </button>

              {/* Clear Cart */}
              <button
                onClick={clearCart}
                className="w-full py-2 text-black/40 font-body text-xs tracking-wider uppercase hover:text-red-500 transition-colors"
              >
                Vaciar Carrito
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
