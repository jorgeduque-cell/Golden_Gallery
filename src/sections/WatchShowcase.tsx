import { useRef, useState, useEffect } from 'react';
import { ArrowRight, Clock, Star, Shield, ChevronDown } from 'lucide-react';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';

/** Featured watch for the hero area */
const FEATURED_WATCH = {
  name: 'Serrat Heritage',
  tagline: 'El Tiempo como Obra de Arte',
  description:
    'Serrat — una pieza maestra de relojería que fusiona la tradición suiza con el espíritu colombiano. Movimiento automático, caja de oro rosa de 18k y cristal de zafiro anti-reflectante.',
  image: '/watch-hero.png',
};

/** Gallery watches */
const WATCH_GALLERY = [
  {
    id: 'w1',
    name: 'Serrat Élégance',
    subtitle: 'Colección Dama',
    price: 'Consultar',
    image: '/watch-1.png',
    detail: 'Oro 18k · Diamantes · Cuarzo suizo',
  },
  {
    id: 'w2',
    name: 'Serrat Chronograph',
    subtitle: 'Colección Caballero',
    price: 'Consultar',
    image: '/watch-2.png',
    detail: 'Oro rosa · Piel italiana · Automático',
  },
  {
    id: 'w3',
    name: 'Serrat Classique',
    subtitle: 'Colección Unisex',
    price: 'Consultar',
    image: '/watch-3.png',
    detail: 'Acero y oro · Cristal zafiro · Swiss made',
  },
];

/** Floating gold particles — decorative */
function GoldParticles() {
  const particles = useRef(
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 4 + 1,
      delay: Math.random() * 8,
      duration: Math.random() * 6 + 6,
      opacity: Math.random() * 0.4 + 0.1,
    }))
  ).current;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: `radial-gradient(circle, #D4AF37 0%, transparent 70%)`,
            opacity: p.opacity,
            animation: `float-particle ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export default function WatchShowcase() {
  const { ref: heroRef, isVisible: _heroVisible } = useIntersectionReveal({ threshold: 0.05 });
  const { ref: galleryRef, isVisible: galleryVisible } = useIntersectionReveal({ threshold: 0.1 });
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [heroLoaded, setHeroLoaded] = useState(false);

  // Trigger hero animation on mount (since user just clicked the nav)
  useEffect(() => {
    const timer = setTimeout(() => setHeroLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* ═══════════════ HERO — FULL VIEWPORT ═══════════════ */}
      <section
        ref={heroRef}
        className="relative w-full min-h-screen flex items-center overflow-hidden"
      >
        {/* Gold Particles */}
        <GoldParticles />

        {/* Decorative SVG lines */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-15"
          preserveAspectRatio="none"
          viewBox="0 0 1920 1080"
          aria-hidden="true"
        >
          <line x1="0" y1="200" x2="1920" y2="200" stroke="url(#gold-h)" strokeWidth="0.5" />
          <line x1="0" y1="880" x2="1920" y2="880" stroke="url(#gold-h)" strokeWidth="0.5" />
          <line x1="300" y1="0" x2="300" y2="1080" stroke="url(#gold-v)" strokeWidth="0.3" />
          <line x1="1620" y1="0" x2="1620" y2="1080" stroke="url(#gold-v)" strokeWidth="0.3" />
          <defs>
            <linearGradient id="gold-h" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="30%" stopColor="#D4AF37" />
              <stop offset="70%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
            <linearGradient id="gold-v" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="30%" stopColor="#D4AF37" />
              <stop offset="70%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>

        {/* Hero content — 2 columns */}
        <div className="relative z-10 w-full px-6 lg:px-16 pt-28 pb-20">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left — Featured Watch Image */}
            <div
              className={`relative transition-all duration-1000 delay-300 ${
                heroLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-16'
              }`}
            >
              {/* Gold ring glow */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-[80%] aspect-square rounded-full opacity-20"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(212,175,55,0.3) 0%, rgba(212,175,55,0.05) 50%, transparent 70%)',
                  }}
                />
              </div>
              <img
                src={FEATURED_WATCH.image}
                alt={FEATURED_WATCH.name}
                className="relative z-10 w-full max-w-lg mx-auto drop-shadow-2xl"
                style={{ filter: 'drop-shadow(0 0 40px rgba(212,175,55,0.15))' }}
              />
            </div>

            {/* Right — Text Content */}
            <div className="flex flex-col justify-center">
              {/* Section label */}
              <div
                className={`flex items-center gap-4 mb-8 transition-all duration-700 delay-500 ${
                  heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                <span className="w-12 h-px bg-gold" />
                <span className="text-xs font-body tracking-[0.3em] uppercase text-gold/80">
                  Serrat · Alta Relojería
                </span>
              </div>

              {/* Headline */}
              <h1
                className={`font-display text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-4 transition-all duration-700 delay-600 ${
                  heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                Relojería
                <br />
                <span className="text-gradient-gold">de Lujo</span>
              </h1>

              {/* Tagline */}
              <p
                className={`font-display text-xl md:text-2xl text-white/60 italic mb-6 transition-all duration-700 delay-700 ${
                  heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {FEATURED_WATCH.tagline}
              </p>

              {/* Description */}
              <p
                className={`font-body text-base text-white/50 leading-relaxed max-w-md mb-10 transition-all duration-700 delay-[800ms] ${
                  heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {FEATURED_WATCH.description}
              </p>

              {/* Feature badges */}
              <div
                className={`flex flex-wrap gap-6 mb-10 transition-all duration-700 delay-[900ms] ${
                  heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {[
                  { icon: Clock, label: 'Swiss Made' },
                  { icon: Star, label: 'Edición Limitada' },
                  { icon: Shield, label: 'Garantía Vitalicia' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-white/40">
                    <Icon className="w-4 h-4 text-gold/70" />
                    <span className="font-body text-xs tracking-wider uppercase">{label}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div
                className={`transition-all duration-700 delay-[1000ms] ${
                  heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                <a
                  href="#watch-gallery"
                  className="group inline-flex items-center gap-3 px-8 py-4 border border-gold/40 text-gold font-body text-sm tracking-wider uppercase transition-all duration-500 hover:bg-gold/10 hover:border-gold hover:shadow-gold"
                >
                  <span>Explorar Colección</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                </a>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div
            className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-700 delay-[1200ms] ${
              heroLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-white/30">
              Descubre más
            </span>
            <ChevronDown className="w-4 h-4 text-gold/50 animate-bounce" />
          </div>
        </div>
      </section>

      {/* ═══════════════ DIVIDER ═══════════════ */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-8">
        <div className="flex items-center gap-6">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
          <Clock className="w-5 h-5 text-gold/40" />
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        </div>
      </div>

      {/* ═══════════════ GALLERY ═══════════════ */}
      <section id="watch-gallery" ref={galleryRef} className="relative z-10 px-6 lg:px-16 pb-32">
        {/* Gallery header */}
        <div className="max-w-7xl mx-auto mb-14">
          <div
            className={`flex items-center gap-4 mb-4 transition-all duration-700 ${
              galleryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <span className="w-8 h-px bg-gold/50" />
            <span className="text-xs font-body tracking-[0.3em] uppercase text-white/40">
              Colección Exclusiva
            </span>
          </div>
          <h2
            className={`font-display text-3xl md:text-4xl text-white/90 transition-all duration-700 delay-100 ${
              galleryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Piezas que Definen el Tiempo
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {WATCH_GALLERY.map((watch, index) => (
            <div
              key={watch.id}
              className={`group relative transition-all duration-700 ${
                galleryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
              onMouseEnter={() => setHoveredCard(watch.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Card */}
              <div
                className="relative overflow-hidden transition-all duration-500"
                style={{
                  background:
                    hoveredCard === watch.id
                      ? 'rgba(255,255,255,0.06)'
                      : 'rgba(255,255,255,0.03)',
                  backdropFilter: 'blur(12px)',
                  border: `1px solid ${
                    hoveredCard === watch.id
                      ? 'rgba(212,175,55,0.4)'
                      : 'rgba(255,255,255,0.06)'
                  }`,
                  boxShadow:
                    hoveredCard === watch.id
                      ? '0 0 40px rgba(212,175,55,0.1), 0 20px 60px rgba(0,0,0,0.4)'
                      : '0 4px 20px rgba(0,0,0,0.3)',
                }}
              >
                {/* Image */}
                <div className="relative aspect-square overflow-hidden bg-black/40">
                  <img
                    src={watch.image}
                    alt={watch.name}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      hoveredCard === watch.id ? 'scale-110' : 'scale-100'
                    }`}
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className="px-3 py-1 text-[10px] font-body tracking-wider uppercase"
                      style={{
                        background: 'rgba(212,175,55,0.15)',
                        border: '1px solid rgba(212,175,55,0.3)',
                        color: '#D4AF37',
                      }}
                    >
                      {watch.subtitle}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <h3 className="font-display text-xl text-white mb-1">{watch.name}</h3>
                  <p className="font-body text-xs text-white/40 tracking-wider mb-4">
                    {watch.detail}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-body text-sm text-gold/80 tracking-wider uppercase">
                      {watch.price}
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 text-gold/50 transition-all duration-300 ${
                        hoveredCard === watch.id
                          ? 'opacity-100 translate-x-0'
                          : 'opacity-0 -translate-x-2'
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════ CONTACT / CTA SECTION ═══════════════ */}
      <section id="contact" className="relative z-10 px-6 lg:px-16 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="w-12 h-px bg-gold/30" />
            <Clock className="w-5 h-5 text-gold/50" />
            <span className="w-12 h-px bg-gold/30" />
          </div>
          <h2 className="font-display text-3xl md:text-5xl text-white/90 mb-6">
            ¿Interesado en una Pieza <span className="text-gradient-gold">Serrat</span>?
          </h2>
          <p className="font-body text-base text-white/40 leading-relaxed max-w-xl mx-auto mb-10">
            Cada reloj Serrat es una inversión en elegancia. Contáctanos para una asesoría
            personalizada y descubre la pieza que complementa tu estilo.
          </p>
          <a
            href="https://wa.me/573001234567?text=Hola,%20me%20interesa%20la%20colección%20Serrat"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-10 py-4 bg-gold text-white font-body text-sm tracking-wider uppercase transition-all duration-500 hover:bg-gold-dark hover:shadow-gold-lg"
          >
            <span>Solicitar Información</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
          </a>
        </div>
      </section>
    </div>
  );
}
