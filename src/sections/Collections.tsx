import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { CollectionKey } from '@/data/collections';

const collections = [
  {
    id: 1,
    key: 'america' as CollectionKey,
    name: 'América',
    description: 'La fuerza ancestral del continente americano en cada pieza.',
    image: '/collection-america.png',
    region: 'América',
  },
  {
    id: 2,
    key: 'europa' as CollectionKey,
    name: 'Europa',
    description: 'Elegancia mediterránea y alta joyería del Viejo Mundo.',
    image: '/collection-europa.png',
    region: 'Europa',
  },
  {
    id: 3,
    key: 'exclusivo' as CollectionKey,
    name: 'Exclusivo',
    description: 'Nuestras piezas más emblemáticas, ediciones limitadas.',
    image: '/collection-exclusivo.png',
    region: 'Exclusivo',
  },
];

interface CollectionsProps {
  onCollectionClick?: (key: CollectionKey) => void;
}

export default function Collections({ onCollectionClick }: CollectionsProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleClick = (key: CollectionKey) => {
    onCollectionClick?.(key);
  };

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* World Map Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg
          viewBox="0 0 1000 500"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M200,150 Q250,100 300,150 T400,150 M500,100 Q550,80 600,120 M700,150 Q750,130 800,160"
            fill="none"
            stroke="#000"
            strokeWidth="1"
          />
          <ellipse cx="200" cy="200" rx="80" ry="60" fill="none" stroke="#000" strokeWidth="0.5" />
          <ellipse cx="500" cy="180" rx="100" ry="70" fill="none" stroke="#000" strokeWidth="0.5" />
          <ellipse cx="800" cy="220" rx="90" ry="80" fill="none" stroke="#000" strokeWidth="0.5" />
          <ellipse cx="220" cy="350" rx="60" ry="80" fill="none" stroke="#000" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="w-full px-6 lg:px-16">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div
            className={`flex items-center gap-4 mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <span className="w-12 h-px bg-gold" />
            <span className="section-label">Explora el Mundo</span>
          </div>

          <p
            className={`font-body text-lg md:text-xl text-black/70 leading-relaxed transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            Únete a nuestra aventura alrededor del mundo donde hemos recorrido el planeta,
            capturando el espíritu del tiempo y la cultura a través de una impresionante
            colección de joyería.
          </p>
        </div>

        {/* Collection Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {collections.map((collection, index) => (
            <button
              key={collection.id}
              className={`group relative text-left transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
              onMouseEnter={() => setHoveredCard(collection.id)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => handleClick(collection.key)}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
                {/* Image */}
                <img
                  src={collection.image}
                  alt={collection.name}
                  className={`w-full h-full object-cover transition-transform duration-700 ${
                    hoveredCard === collection.id ? 'scale-110' : 'scale-100'
                  }`}
                />

                {/* Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 ${
                    hoveredCard === collection.id ? 'opacity-100' : 'opacity-70'
                  }`}
                />

                {/* Region Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 text-black text-xs font-body tracking-wider uppercase">
                    {collection.region}
                  </span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-2xl text-white mb-2">
                    {collection.name}
                  </h3>
                  <p
                    className={`font-body text-sm text-white/80 mb-4 transition-all duration-500 ${
                      hoveredCard === collection.id
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-4'
                    }`}
                  >
                    {collection.description}
                  </p>
                  <span
                    className={`inline-flex items-center gap-2 text-gold font-body text-sm tracking-wider uppercase transition-all duration-500 ${
                      hoveredCard === collection.id
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-4'
                    }`}
                  >
                    <span>Explorar</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
