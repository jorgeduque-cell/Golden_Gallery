import { useState } from 'react';
import { ShoppingBag, Check } from 'lucide-react';
import { CATALOG_SECTIONS } from '@/data/products';
import type { Product } from '@/data/products';
import { useIntersectionReveal } from '@/hooks/useIntersectionReveal';
import { useCartContext } from '@/context/CartProvider';

/** Delay in ms for the "Agregado" feedback animation */
const ADDED_FEEDBACK_DELAY_MS = 2000;

export default function Catalog() {
  const { ref: sectionRef, isVisible } = useIntersectionReveal({ threshold: 0.05 });
  const { addItem } = useCartContext();
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);
  const [addedToCart, setAddedToCart] = useState<string[]>([]);

  const handleAddToCart = (product: Product) => {
    if (addedToCart.includes(product.id)) return;

    setAddedToCart([...addedToCart, product.id]);
    addItem(product);

    setTimeout(() => {
      setAddedToCart((prev) => prev.filter((id) => id !== product.id));
    }, ADDED_FEEDBACK_DELAY_MS);
  };

  return (
    <section
      id="catalog"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-white overflow-hidden"
    >
      <div className="w-full px-6 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20">
          <div>
            <div
              className={`flex items-center gap-4 mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <span className="w-12 h-px bg-gold" />
              <span className="section-label">Nuestros Productos</span>
            </div>

            <h2
              className={`heading-lg text-black mb-4 transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Catálogo
            </h2>

            <p
              className={`font-body text-black/60 max-w-lg transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Selecciona tu estilo único. Crea tu visión combinando estos tesoros de nuestro
              catálogo cuidadosamente seleccionado.
            </p>
          </div>
        </div>

        {/* Category Sections */}
        {CATALOG_SECTIONS.map((section, sectionIndex) => (
          <div key={section.category} className={`mb-20 last:mb-0`}>
            {/* Category Header */}
            <div
              className={`flex items-center gap-5 mb-10 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${200 + sectionIndex * 150}ms` }}
            >
              <span className="w-10 h-px bg-gold" />
              <h3 className="font-display text-2xl md:text-3xl text-black tracking-wide capitalize">
                {section.label}
              </h3>
              <span className="flex-1 h-px bg-black/10" />
              <span className="font-body text-xs text-black/40 tracking-wider uppercase">
                {section.products.length} {section.products.length === 1 ? 'pieza' : 'piezas'}
              </span>
            </div>

            {/* Products Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {section.products.map((product, index) => (
                <div
                  key={product.id}
                  className={`group transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  }`}
                  style={{ transitionDelay: `${300 + sectionIndex * 150 + index * 100}ms` }}
                  onMouseEnter={() => setHoveredProduct(product.id)}
                  onMouseLeave={() => setHoveredProduct(null)}
                >
                  {/* Product Image */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100 mb-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className={`w-full h-full object-cover transition-transform duration-700 ${
                        hoveredProduct === product.id ? 'scale-110' : 'scale-100'
                      }`}
                    />

                    {/* Quick Add Button */}
                    <button
                      onClick={() => handleAddToCart(product)}
                      className={`absolute bottom-4 left-4 right-4 py-3 font-body text-sm tracking-wider uppercase transition-all duration-500 flex items-center justify-center gap-2 ${
                        hoveredProduct === product.id
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-4'
                      } ${
                        addedToCart.includes(product.id)
                          ? 'bg-green-500 text-white'
                          : 'bg-white text-black hover:bg-gold hover:text-white'
                      }`}
                    >
                      {addedToCart.includes(product.id) ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Agregado</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>Agregar al carrito</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Product Info */}
                  <div>
                    <span className="text-xs font-body text-black/40 tracking-wider uppercase">
                      {product.collection}
                    </span>
                    <h3 className="font-display text-lg text-black mt-1 mb-2 group-hover:text-gold transition-colors">
                      {product.name}
                    </h3>
                    <p className="font-body text-black/50 text-sm">
                      Ref: {product.referenceCode}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
