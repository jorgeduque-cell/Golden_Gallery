import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, ShoppingBag, Check, Gem } from 'lucide-react';
import { getCollectionDef, getCollectionProducts } from '@/data/collections';
import type { CollectionKey } from '@/data/collections';
import type { Product } from '@/data/products';
import { useCartContext } from '@/context/CartProvider';

const ADDED_FEEDBACK_DELAY_MS = 2000;

interface CollectionShowcaseProps {
  collectionKey: CollectionKey;
  onBack: () => void;
}

export default function CollectionShowcase({ collectionKey, onBack }: CollectionShowcaseProps) {
  const collection = getCollectionDef(collectionKey);
  const products = getCollectionProducts(collectionKey);
  const { addItem } = useCartContext();

  const [loaded, setLoaded] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [addedToCart, setAddedToCart] = useState<string[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleAddToCart = (product: Product) => {
    if (addedToCart.includes(product.id)) return;
    setAddedToCart([...addedToCart, product.id]);
    addItem(product);
    setTimeout(() => {
      setAddedToCart((prev) => prev.filter((id) => id !== product.id));
    }, ADDED_FEEDBACK_DELAY_MS);
  };

  const theme = collection.theme;

  return (
    <div
      className="relative min-h-screen transition-colors duration-700"
      style={{ background: theme.background }}
    >
      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative w-full min-h-[85vh] flex items-center overflow-hidden">
        {/* Decorative particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          {Array.from({ length: 20 }, (_, i) => (
            <span
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: Math.random() * 3 + 1,
                height: Math.random() * 3 + 1,
                background: `radial-gradient(circle, ${theme.accent} 0%, transparent 70%)`,
                opacity: Math.random() * 0.3 + 0.1,
                animation: `float-particle ${Math.random() * 6 + 6}s ease-in-out ${Math.random() * 8}s infinite`,
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full px-6 lg:px-16 pt-28 pb-20">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left — Hero Image */}
            <div
              className={`relative transition-all duration-1000 delay-300 ${
                loaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'
              }`}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-[90%] aspect-[16/10] rounded-lg opacity-20"
                  style={{
                    background: `radial-gradient(ellipse, ${theme.accent}44 0%, ${theme.accent}11 50%, transparent 70%)`,
                  }}
                />
              </div>
              <img
                src={collection.heroImage}
                alt={collection.title}
                className="relative z-10 w-full max-w-2xl mx-auto rounded-sm shadow-2xl"
                style={{ filter: `drop-shadow(0 0 60px ${theme.accent}22)` }}
              />
            </div>

            {/* Right — Text */}
            <div className="flex flex-col justify-center">
              {/* Back button */}
              <button
                onClick={onBack}
                className={`group inline-flex items-center gap-2 mb-8 transition-all duration-700 delay-200 ${
                  loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ color: theme.bodyColor }}
              >
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-2" />
                <span className="font-body text-sm tracking-wider uppercase">Volver a la galería</span>
              </button>

              {/* Label */}
              <div
                className={`flex items-center gap-4 mb-6 transition-all duration-700 delay-400 ${
                  loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                <span className="w-12 h-px" style={{ background: theme.accent }} />
                <span
                  className="text-xs font-body tracking-[0.3em] uppercase"
                  style={{ color: `${theme.accent}cc` }}
                >
                  Colección · {collection.title}
                </span>
              </div>

              {/* Title */}
              <h1
                className={`font-display text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-4 transition-all duration-700 delay-500 ${
                  loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ color: theme.headingColor }}
              >
                {collection.title}
              </h1>

              {/* Subtitle */}
              <p
                className={`font-display text-xl md:text-2xl italic mb-6 transition-all duration-700 delay-600 ${
                  loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ color: theme.bodyColor }}
              >
                {collection.subtitle}
              </p>

              {/* Description */}
              <p
                className={`font-body text-base leading-relaxed max-w-md mb-10 transition-all duration-700 delay-700 ${
                  loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ color: theme.bodyColor }}
              >
                {collection.description}
              </p>

              {/* Feature badges */}
              <div
                className={`flex flex-wrap gap-6 mb-10 transition-all duration-700 delay-[800ms] ${
                  loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {collection.features.map(({ label, detail }) => (
                  <div key={label} className="flex items-center gap-2" style={{ color: theme.bodyColor }}>
                    <Gem className="w-4 h-4" style={{ color: `${theme.accent}aa` }} />
                    <div>
                      <span className="font-body text-[10px] tracking-wider uppercase block" style={{ color: `${theme.accent}99` }}>
                        {label}
                      </span>
                      <span className="font-body text-xs tracking-wider">{detail}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div
                className={`transition-all duration-700 delay-[900ms] ${
                  loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                <a
                  href="#collection-products"
                  className="group inline-flex items-center gap-3 px-8 py-4 font-body text-sm tracking-wider uppercase transition-all duration-500"
                  style={{
                    border: `1px solid ${theme.accent}66`,
                    color: theme.accent,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `${theme.accent}1a`;
                    e.currentTarget.style.borderColor = theme.accent;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.borderColor = `${theme.accent}66`;
                  }}
                >
                  <span>Ver Piezas</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ DIVIDER ═══════════════ */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-8">
        <div className="flex items-center gap-6">
          <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, transparent, ${theme.accent}44, transparent)` }} />
          <Gem className="w-5 h-5" style={{ color: `${theme.accent}66` }} />
          <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, transparent, ${theme.accent}44, transparent)` }} />
        </div>
      </div>

      {/* ═══════════════ PRODUCTS GALLERY ═══════════════ */}
      <section id="collection-products" className="relative z-10 px-6 lg:px-16 pb-32">
        {/* Gallery header */}
        <div className="max-w-7xl mx-auto mb-14">
          <div className="flex items-center gap-4 mb-4">
            <span className="w-8 h-px" style={{ background: `${theme.accent}88` }} />
            <span
              className="text-xs font-body tracking-[0.3em] uppercase"
              style={{ color: theme.bodyColor }}
            >
              {products.length} Piezas
            </span>
          </div>
          <h2
            className="font-display text-3xl md:text-4xl"
            style={{ color: `${theme.headingColor}ee` }}
          >
            Colección {collection.title}
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`group relative transition-all duration-700 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${800 + index * 120}ms` }}
              onMouseEnter={() => setHoveredCard(product.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div
                className="relative overflow-hidden transition-all duration-500"
                style={{
                  background: hoveredCard === product.id
                    ? theme.cardBg.replace('0.06', '0.12').replace('0.04', '0.08')
                    : theme.cardBg,
                  backdropFilter: 'blur(12px)',
                  border: `1px solid ${
                    hoveredCard === product.id ? theme.accent + '66' : theme.cardBorder
                  }`,
                  boxShadow: hoveredCard === product.id
                    ? `0 0 40px ${theme.accent}15, 0 20px 60px rgba(0,0,0,0.4)`
                    : '0 4px 20px rgba(0,0,0,0.3)',
                }}
              >
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden" style={{ background: 'rgba(0,0,0,0.3)' }}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      hoveredCard === product.id ? 'scale-110' : 'scale-100'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className="px-3 py-1 text-[10px] font-body tracking-wider uppercase"
                      style={{
                        background: `${theme.accent}22`,
                        border: `1px solid ${theme.accent}44`,
                        color: theme.accent,
                      }}
                    >
                      {product.category}
                    </span>
                  </div>

                  {/* Quick Add overlay */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    className={`absolute bottom-4 left-4 right-4 py-3 font-body text-sm tracking-wider uppercase transition-all duration-500 flex items-center justify-center gap-2 ${
                      hoveredCard === product.id
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-4'
                    }`}
                    style={{
                      background: addedToCart.includes(product.id) ? '#22c55e' : 'rgba(255,255,255,0.95)',
                      color: addedToCart.includes(product.id) ? '#fff' : '#000',
                    }}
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

                {/* Info */}
                <div className="p-6">
                  <h3 className="font-display text-xl mb-1" style={{ color: theme.headingColor }}>
                    {product.name}
                  </h3>
                  <p
                    className="font-body text-xs tracking-wider mb-3"
                    style={{ color: theme.bodyColor }}
                  >
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span
                      className="font-body text-sm tracking-wider uppercase"
                      style={{ color: `${theme.accent}cc` }}
                    >
                      Ref: {product.referenceCode}
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 transition-all duration-300 ${
                        hoveredCard === product.id
                          ? 'opacity-100 translate-x-0'
                          : 'opacity-0 -translate-x-2'
                      }`}
                      style={{ color: `${theme.accent}88` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════ BACK CTA ═══════════════ */}
      <section className="relative z-10 px-6 lg:px-16 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="w-12 h-px" style={{ background: `${theme.accent}44` }} />
            <Gem className="w-5 h-5" style={{ color: `${theme.accent}66` }} />
            <span className="w-12 h-px" style={{ background: `${theme.accent}44` }} />
          </div>
          <h2
            className="font-display text-3xl md:text-5xl mb-6"
            style={{ color: `${theme.headingColor}ee` }}
          >
            Explora otras{' '}
            <span style={{ color: theme.accent }}>Colecciones</span>
          </h2>
          <p
            className="font-body text-base leading-relaxed max-w-xl mx-auto mb-10"
            style={{ color: theme.bodyColor }}
          >
            Cada colección es un viaje a través de culturas y épocas. Descubre las demás piezas
            que Golden Gallery tiene preparadas para ti.
          </p>
          <button
            onClick={onBack}
            className="group inline-flex items-center gap-3 px-10 py-4 font-body text-sm tracking-wider uppercase transition-all duration-500"
            style={{
              background: theme.accent,
              color: '#fff',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = theme.accentLight;
              e.currentTarget.style.boxShadow = `0 0 30px ${theme.accent}44`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = theme.accent;
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-2" />
            <span>Volver a Golden Gallery</span>
          </button>
        </div>
      </section>
    </div>
  );
}
