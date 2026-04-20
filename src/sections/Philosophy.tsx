import { useEffect, useRef, useState } from 'react';

export default function Philosophy() {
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
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-gradient-to-b from-white via-neutral-50 to-white overflow-hidden"
    >
      {/* Decorative SVG Line */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M0,300 Q300,200 600,300 T1200,250"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="0.5"
          strokeOpacity="0.3"
          className={`transition-all duration-1500 ${
            isVisible ? 'stroke-dashoffset-0' : ''
          }`}
          style={{
            strokeDasharray: 2000,
            strokeDashoffset: isVisible ? 0 : 2000,
            transition: 'stroke-dashoffset 2s ease-out',
          }}
        />
      </svg>

      <div className="w-full px-6 lg:px-16">
        <div className="max-w-5xl mx-auto text-center">
          {/* Philosophy Statement */}
          <div
            className={`mb-16 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="font-body text-lg md:text-xl text-black/70 leading-relaxed max-w-3xl mx-auto">
              Las raíces culturales son esenciales. Es algo que nos sostiene desde lo más profundo 
              de nuestra mente inconsciente. Permítete expresar tu mundo interior y elige tu estado 
              de ánimo y estilo con{' '}
              <span className="text-gold font-medium">Golden Gallery</span>.
            </p>
          </div>

          {/* Large Accent Text */}
          <h2
            className={`font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-black leading-tight transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            La belleza del mundo
            <br />
            <span className="relative inline-block">
              al alcance de tus manos
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 400 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,5 Q100,0 200,5 T400,5"
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="2"
                  strokeOpacity="0.6"
                  style={{
                    strokeDasharray: 400,
                    strokeDashoffset: isVisible ? 0 : 400,
                    transition: 'stroke-dashoffset 1.5s ease-out 0.5s',
                  }}
                />
              </svg>
            </span>
          </h2>

          {/* Decorative Elements */}
          <div className="mt-16 flex justify-center items-center gap-8">
            <div
              className={`w-16 h-px bg-gold/40 transition-all duration-700 delay-400 ${
                isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
              }`}
            />
            <div
              className={`w-3 h-3 rounded-full border border-gold/60 transition-all duration-700 delay-500 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
              }`}
            />
            <div
              className={`w-16 h-px bg-gold/40 transition-all duration-700 delay-400 ${
                isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Floating Decorative Circles */}
      <div className="absolute top-20 left-20 w-32 h-32 rounded-full border border-gold/10 animate-float" />
      <div
        className="absolute bottom-20 right-32 w-24 h-24 rounded-full border border-gold/10 animate-float"
        style={{ animationDelay: '2s' }}
      />
    </section>
  );
}
