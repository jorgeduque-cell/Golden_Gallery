import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #D4AF37 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="w-full px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center max-w-7xl mx-auto">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            {/* Section Label */}
            <div
              className={`flex items-center gap-4 mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <span className="w-12 h-px bg-gold" />
              <span className="section-label">Nuestra Esencia</span>
            </div>

            {/* Headline */}
            <h2
              className={`heading-lg text-black mb-8 transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Diversidad de
              <br />
              <span className="text-gold">Belleza</span>
            </h2>

            {/* Body Text */}
            <div
              className={`space-y-6 mb-10 transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <p className="body-text">
                Hemos recorrido Colombia y seleccionado piezas excepcionales de joyería artesanal. 
                Cada una es única y unida por ideas que representan nuestra rica herencia cultural.
              </p>
              <p className="body-text">
                Nuestra misión es mostrar la diversidad cultural y celebrar la singularidad de los 
                motivos tradicionales con la más alta calidad de producción y artesanía.
              </p>
            </div>

            {/* CTA */}
            <a
              href="#collections"
              className={`inline-flex items-center gap-3 text-black font-body text-sm tracking-wider uppercase group transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <span className="link-underline">Comienza tu Viaje</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
            </a>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <div
              className={`relative transition-all duration-1000 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
            >
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border border-gold/30 -z-10 transform rotate-2" />
              <div className="absolute -inset-8 border border-gold/10 -z-20 transform -rotate-1" />

              {/* Main Image */}
              <div className="relative overflow-hidden">
                <img
                  src="/about-jewelry.jpg"
                  alt="Joyería artesanal colombiana"
                  className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gold/10 opacity-0 hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Floating Quote */}
              <div
                className={`absolute -bottom-8 -left-8 lg:-left-16 bg-white p-6 shadow-xl max-w-xs transition-all duration-700 delay-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <p className="font-display text-xl text-black italic">
                  "La belleza del mundo al alcance de tus manos"
                </p>
                <div className="mt-3 w-12 h-px bg-gold" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Large Decorative Text */}
      <div
        className={`absolute bottom-12 right-0 font-display text-[120px] lg:text-[180px] text-black/[0.02] leading-none pointer-events-none select-none transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
        }`}
      >
        GG
      </div>
    </section>
  );
}
