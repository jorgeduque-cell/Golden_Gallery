import { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

/** Auto-play interval for hero carousel in ms */
const AUTOPLAY_INTERVAL_MS = 6000;
/** Animation lock duration in ms */
const ANIMATION_DURATION_MS = 800;

const collections = [
  {
    id: 1,
    title: 'Misterio de México',
    subtitle: 'Descubre el alma vibrante de México a través de nuestra exquisita colección, donde cada pieza cuenta una historia de cultura, tradición y arte.',
    image: '/collection-mexico.jpg',
  },
  {
    id: 2,
    title: 'Valle del Indo',
    subtitle: 'La riqueza cultural del Valle del Indo en cada pieza, con diseños que honran milenios de tradición artesanal.',
    image: '/collection-indus.jpg',
  },
  {
    id: 3,
    title: 'Calor Italiano',
    subtitle: 'Elegancia mediterránea y pasión artesanal en joyas que capturan la esencia del diseño italiano.',
    image: '/collection-italy.jpg',
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isAnimatingRef = useRef(false);

  const nextSlide = useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % collections.length);
    setTimeout(() => {
      isAnimatingRef.current = false;
      setIsAnimating(false);
    }, ANIMATION_DURATION_MS);
  }, []);

  const prevSlide = useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + collections.length) % collections.length);
    setTimeout(() => {
      isAnimatingRef.current = false;
      setIsAnimating(false);
    }, ANIMATION_DURATION_MS);
  }, []);

  const goToSlide = useCallback((index: number) => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => {
      isAnimatingRef.current = false;
      setIsAnimating(false);
    }, ANIMATION_DURATION_MS);
  }, []);

  // Auto-play with stable ref to avoid interval restart on slide change
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [nextSlide]);

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current || !contentRef.current) return;
      const scrollY = window.scrollY;
      const heroHeight = heroRef.current.offsetHeight;
      const progress = Math.min(scrollY / heroHeight, 1);

      contentRef.current.style.transform = `translateY(${-progress * 100}px)`;
      contentRef.current.style.opacity = `${1 - progress * 0.8}`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={heroRef} className="relative w-full h-screen overflow-hidden">
      {/* Background Images */}
      {collections.map((collection, index) => (
        <div
          key={collection.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms]"
            style={{
              backgroundImage: `url(${collection.image})`,
              transform: index === currentSlide ? 'scale(1.05)' : 'scale(1)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        </div>
      ))}

      {/* Decorative Gold Line */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M0,800 Q400,600 960,700 T1920,600"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="1"
          strokeOpacity="0.4"
          className="animate-pulse"
        />
        <path
          d="M100,900 Q500,750 960,850 T1820,750"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="0.5"
          strokeOpacity="0.3"
        />
      </svg>

      {/* Content */}
      <div ref={contentRef} className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-16 pt-36 lg:pt-44 pb-52">
        <div className="max-w-4xl">
          {/* Collection Badge */}
          <div
            className={`inline-flex items-center gap-3 mb-8 transition-all duration-700 ${
              isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
            }`}
          >
            <span className="w-12 h-px bg-gold" />
            <span className="text-gold font-body text-xs tracking-[0.3em] uppercase">
              Colección Étnica Colombiana
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="mb-6">
            <span
              className={`block font-display text-4xl md:text-5xl lg:text-7xl text-white leading-tight transition-all duration-700 delay-100 ${
                isAnimating ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'
              }`}
            >
              Joyería
            </span>
            <span
              className={`block font-display text-4xl md:text-5xl lg:text-7xl text-white leading-tight transition-all duration-700 delay-200 ${
                isAnimating ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'
              }`}
            >
              de Autor
            </span>
            <span
              className={`block font-display text-4xl md:text-5xl lg:text-7xl text-gold leading-tight transition-all duration-700 delay-300 ${
                isAnimating ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'
              }`}
            >
              desde Bogotá
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className={`font-body text-lg md:text-xl text-white/80 max-w-xl mb-10 transition-all duration-700 delay-400 ${
              isAnimating ? 'opacity-0 translate-y-6' : 'opacity-100 translate-y-0'
            }`}
          >
            Descubre piezas únicas que celebran la elegancia atemporal y la artesanía colombiana
          </p>

          {/* CTA Button */}
          <a
            href="#collections"
            className={`inline-flex items-center gap-3 btn-primary group transition-all duration-700 delay-500 ${
              isAnimating ? 'opacity-0 translate-y-6' : 'opacity-100 translate-y-0'
            }`}
          >
            <span>Explorar Colección</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
          </a>
        </div>

        {/* Current Collection Info */}
        <div className="absolute bottom-14 left-6 lg:left-16 max-w-sm">
          <div
            className={`transition-all duration-700 ${
              isAnimating ? 'opacity-0 translate-x-[-20px]' : 'opacity-100 translate-x-0'
            }`}
          >
            <h3 className="font-display text-xl md:text-2xl text-white mb-1">
              {collections[currentSlide].title}
            </h3>
            <p className="font-body text-xs text-white/60 leading-relaxed line-clamp-2">
              {collections[currentSlide].subtitle}
            </p>
          </div>
        </div>

        {/* Slide Navigation */}
        <div className="absolute bottom-14 right-6 lg:right-16 flex items-center gap-4">
          <button
            onClick={prevSlide}
            className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-all"
            aria-label="Diapositiva anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-all"
            aria-label="Siguiente diapositiva"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3">
          {collections.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-1 rounded-full transition-all duration-500 ${
                index === currentSlide ? 'w-8 bg-gold' : 'w-4 bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Ir a diapositiva ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
