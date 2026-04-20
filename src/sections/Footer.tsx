import { useEffect, useRef, useState } from 'react';
import { Instagram, Facebook, Mail } from 'lucide-react';

const footerLinks = [
  { name: 'Términos de Uso', href: '#' },
  { name: 'Política de Privacidad', href: '#' },
  { name: 'Envíos y Devoluciones', href: '#' },
];

export default function Footer({ watchMode: _watchMode }: { watchMode?: boolean }) {
  const footerRef = useRef<HTMLDivElement>(null);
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

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative w-full bg-neutral-900 text-white overflow-hidden"
    >
      {/* Decorative Gold Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="w-full px-6 lg:px-16 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column - Address */}
          <div>
            <div
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <h3 className="font-display text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-8">
                Cc Galerías
                <br />
                Calle 53b # 25-21, Local 1039
                <br />
                <span className="text-gold">Bogotá, Colombia</span>
              </h3>
            </div>

            {/* Email */}
            <div
              className={`flex items-center gap-3 transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <Mail className="w-5 h-5 text-gold" />
              <a
                href="mailto:contacto@goldengallery.co"
                className="font-body text-white/70 hover:text-gold transition-colors"
              >
                contacto@goldengallery.co
              </a>
            </div>
          </div>

          {/* Right Column - Links & Social */}
          <div className="flex flex-col justify-between">
            {/* Social Icons */}
            <div
              className={`flex items-center gap-6 mb-12 transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <a
                href="https://www.instagram.com/goldengallerycol/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-gold hover:text-gold hover:scale-110 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-gold hover:text-gold hover:scale-110 transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>

            {/* Navigation Links */}
            <nav
              className={`flex flex-wrap gap-6 mb-12 transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-body text-sm text-white/50 hover:text-gold transition-colors link-underline"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Logo */}
            <div
              className={`transition-all duration-700 delay-400 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="font-display text-4xl md:text-5xl text-white/10">
                <span className="font-light italic">G</span>
                <span className="font-normal">olden </span>
                <span className="font-light italic">G</span>
                <span className="font-normal">allery</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="w-full px-6 lg:px-16 py-6">
          <div
            className={`flex flex-col md:flex-row items-center justify-between gap-4 transition-all duration-700 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <p className="font-body text-xs text-white/40">
              © {new Date().getFullYear()} Golden Gallery. Todos los derechos reservados.
            </p>

          </div>
        </div>
      </div>

      {/* Large Background Text */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none">
        <div
          className={`font-display text-[200px] md:text-[300px] lg:text-[400px] text-white/[0.02] leading-none text-center whitespace-nowrap transition-all duration-1000 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          GOLDEN
        </div>
      </div>
    </footer>
  );
}
