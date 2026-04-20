import { useEffect, useRef, useState } from 'react';
import { Send, Check } from 'lucide-react';

export default function Newsletter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setEmail('');
    }, 1000);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-white overflow-hidden"
    >
      <div className="w-full px-6 lg:px-16">
        <div
          className={`relative max-w-3xl mx-auto bg-neutral-900 rounded-lg p-10 md:p-16 overflow-hidden transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {/* Decorative Background Logo */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
            <span className="font-display text-[300px] text-white/[0.02] select-none">
              GG
            </span>
          </div>

          {/* Corner Decorations */}
          <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-gold/30" />
          <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-gold/30" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-gold/30" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-gold/30" />

          {/* Content */}
          <div className="relative z-10 text-center">
            {!isSubmitted ? (
              <>
                <h2
                  className={`font-display text-3xl md:text-4xl text-white mb-4 transition-all duration-700 delay-100 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  Suscríbete
                </h2>
                <p
                  className={`font-body text-white/60 mb-8 max-w-md mx-auto transition-all duration-700 delay-200 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  Recibe actualizaciones sobre nuevos productos, promociones y eventos exclusivos.
                </p>

                <form
                  onSubmit={handleSubmit}
                  className={`flex flex-col sm:flex-row gap-4 max-w-lg mx-auto transition-all duration-700 delay-300 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  <div className="flex-1 relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Ingresa tu email"
                      className="w-full px-6 py-4 bg-white/10 border border-white/20 text-white placeholder:text-white/40 font-body text-sm focus:outline-none focus:border-gold transition-colors"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-4 bg-white text-black font-body text-sm tracking-wider uppercase hover:bg-gold hover:text-white transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Suscribirse</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </>
            ) : (
              <div className="py-8 animate-scale-in">
                <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-6">
                  <Check className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-display text-2xl text-white mb-2">
                  ¡Gracias por suscribirte!
                </h3>
                <p className="font-body text-white/60">
                  Pronto recibirás nuestras novedades exclusivas.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
