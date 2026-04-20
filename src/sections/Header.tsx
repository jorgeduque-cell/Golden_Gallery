import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Watch, ChevronRight } from 'lucide-react';
import { useCartContext } from '@/context/CartProvider';

/** Scroll distance in px before header background appears */
const SCROLL_THRESHOLD_PX = 100;

interface HeaderProps {
  onCartClick?: () => void;
  watchMode?: boolean;
  onWatchModeToggle?: (active: boolean) => void;
  onBackToHome?: () => void;
}

export default function Header({ onCartClick, watchMode = false, onWatchModeToggle, onBackToHome }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems } = useCartContext();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD_PX);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on mode change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [watchMode]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  /** Colors based on mode + scroll state */
  const isDark = watchMode;
  const bgScrolled = isDark ? 'bg-black/95 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-white/95 backdrop-blur-md shadow-sm';
  const textColor = isDark
    ? 'text-white'
    : isScrolled
      ? 'text-black'
      : 'text-white';
  const textNavColor = isDark
    ? 'text-white/80 hover:text-gold'
    : isScrolled
      ? 'text-black/80 hover:text-black'
      : 'text-white/80 hover:text-white';

  const jewelryNavLinks = [
    { name: 'Colecciones', href: '#collections' },
    { name: 'Catálogo', href: '#catalog' },
    { name: 'Nosotros', href: '#about' },
  ];

  const watchNavLinks = [
    { name: 'Colección', href: '#watch-gallery' },
    { name: 'Contacto', href: '#contact' },
  ];

  const currentNavLinks = watchMode ? watchNavLinks : jewelryNavLinks;

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onBackToHome) {
      onBackToHome();
    } else if (watchMode) {
      onWatchModeToggle?.(false);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* ─── Header Bar ─── */}
      <header
        className={`fixed top-0 left-0 right-0 transition-all duration-500 ${
          isMobileMenuOpen ? 'z-[10001]' : 'z-50'
        } ${
          isScrolled || isDark
            ? `${bgScrolled} py-4`
            : 'bg-transparent py-6'
        } ${isMobileMenuOpen ? (isDark ? '!bg-[#0a0a0a]' : '!bg-white') + ' !shadow-none' : ''}`}
      >
        <div className="w-full px-6 lg:px-12">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" onClick={handleLogoClick}>
              <div className={`font-display text-2xl md:text-3xl tracking-wide transition-colors duration-300 ${
                isMobileMenuOpen
                  ? (isDark ? 'text-white' : 'text-black')
                  : textColor
              }`}>
                <span className="font-light italic">G</span>
                <span className="font-normal">olden </span>
                <span className="font-light italic">G</span>
                <span className="font-normal">allery</span>
              </div>
            </a>

            {/* Desktop Navigation - Strictly hidden on mobile */}
            <nav className="hidden md:flex items-center gap-10">
              {/* Mode toggle: show Joyería link when in watch mode */}
              {watchMode && (
                <button
                  onClick={() => onBackToHome ? onBackToHome() : onWatchModeToggle?.(false)}
                  className="font-body text-sm tracking-wider uppercase transition-all duration-300 text-white/60 hover:text-white link-underline"
                >
                  Joyería
                </button>
              )}

              {currentNavLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`font-body text-sm tracking-wider uppercase transition-all duration-300 link-underline ${textNavColor}`}
                >
                  {link.name}
                </a>
              ))}

              {/* Relojería toggle — only in jewelry mode */}
              {!watchMode && (
                <button
                  onClick={() => onWatchModeToggle?.(true)}
                  className={`group flex items-center gap-2 font-body text-sm tracking-wider uppercase transition-all duration-300 ${
                    isScrolled
                      ? 'text-gold hover:text-gold-dark'
                      : 'text-gold hover:text-gold-light'
                  }`}
                >
                  <Watch className="w-4 h-4 transition-transform group-hover:rotate-12" />
                  <span className="link-underline">Relojería</span>
                </button>
              )}
            </nav>

            {/* Cart & Mobile Menu */}
            <div className="flex items-center gap-4">
              {/* Cart */}
              <button
                onClick={onCartClick}
                className={`relative flex items-center gap-2 transition-colors duration-300 ${
                  isMobileMenuOpen
                    ? (isDark ? 'text-white' : 'text-black')
                    : textColor
                }`}
                aria-label="Abrir carrito"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="font-body text-sm hidden sm:inline">Carrito</span>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-3 bg-gold text-white text-[10px] font-body w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`md:hidden transition-colors duration-300 p-1 ${
                  isMobileMenuOpen
                    ? (isDark ? 'text-white' : 'text-black')
                    : textColor
                }`}
                aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Mobile Menu Overlay (OUTSIDE header to avoid nested fixed issues) ─── */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 10000,
            backgroundColor: isDark ? '#0a0a0a' : '#ffffff',
          }}
        >
          {/* Content with top padding to clear the header bar */}
          <div className="flex flex-col justify-center h-full px-10 pt-24 pb-12">

            {/* ── Section label ── */}
            <div className="mb-8">
              <span className={`font-body text-[10px] tracking-[0.35em] uppercase ${
                isDark ? 'text-gold/70' : 'text-gold'
              }`}>
                {watchMode ? '— Alta Relojería' : '— Joyería Artesanal'}
              </span>
            </div>

            {/* ── Navigation links ── */}
            <nav className="flex flex-col gap-1">
              {currentNavLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`group flex items-center justify-between py-4 border-b ${
                    isDark
                      ? 'border-white/[0.06] hover:border-gold/30'
                      : 'border-black/[0.06] hover:border-gold/30'
                  }`}
                >
                  <span className={`font-display text-3xl tracking-tight transition-colors duration-300 ${
                    isDark ? 'text-white group-hover:text-gold' : 'text-black group-hover:text-gold'
                  }`}>
                    {link.name}
                  </span>
                  <ChevronRight className={`w-5 h-5 transition-all duration-300 transform group-hover:translate-x-1 ${
                    isDark ? 'text-white/20 group-hover:text-gold' : 'text-black/15 group-hover:text-gold'
                  }`} />
                </a>
              ))}
            </nav>

            {/* ── Spacer ── */}
            <div className="flex-1 min-h-[40px]" />

            {/* ── Mode switch button ── */}
            <div>
              {watchMode ? (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onBackToHome ? onBackToHome() : onWatchModeToggle?.(false);
                  }}
                  className="group flex items-center gap-4 py-4 w-full transition-colors duration-300"
                >
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 group-hover:border-gold/40 group-hover:bg-gold/5">
                    <span className="text-white/40 group-hover:text-gold transition-colors text-lg">←</span>
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="font-body text-xs tracking-[0.2em] uppercase text-white/40 group-hover:text-white/70 transition-colors">
                      Volver a
                    </span>
                    <span className="font-display text-lg text-white/70 group-hover:text-gold transition-colors">
                      Joyería
                    </span>
                  </div>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onWatchModeToggle?.(true);
                  }}
                  className="group flex items-center gap-4 py-4 w-full transition-colors duration-300"
                >
                  <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center transition-all duration-500 group-hover:bg-gold/10 group-hover:border-gold/50">
                    <Watch className="w-5 h-5 text-gold/70 group-hover:text-gold transition-colors" />
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="font-body text-xs tracking-[0.2em] uppercase text-black/40 group-hover:text-black/70 transition-colors">
                      Explorar
                    </span>
                    <span className="font-display text-lg text-gold/80 group-hover:text-gold transition-colors">
                      Relojería Exclusiva
                    </span>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
