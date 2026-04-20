import { useState } from 'react';
import './App.css';
import { CartProvider } from './context/CartProvider';
import Header from './sections/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Philosophy from './sections/Philosophy';
import Collections from './sections/Collections';
import CollectionShowcase from './sections/CollectionShowcase';
import WatchShowcase from './sections/WatchShowcase';
import Newsletter from './sections/Newsletter';
import Catalog from './sections/Catalog';
import Footer from './sections/Footer';
import CartDrawer from './components/CartDrawer';
import type { CollectionKey } from './data/collections';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [watchMode, setWatchMode] = useState(false);
  const [activeCollection, setActiveCollection] = useState<CollectionKey | null>(null);

  const handleWatchModeToggle = (active: boolean) => {
    setWatchMode(active);
    setActiveCollection(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCollectionClick = (key: CollectionKey) => {
    setActiveCollection(key);
    setWatchMode(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCollectionBack = () => {
    setActiveCollection(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /** Determine visual mode for header/footer theming */
  const isDarkMode = watchMode || activeCollection !== null;

  return (
    <CartProvider>
      <div
        className={`min-h-screen transition-colors duration-700 ${
          isDarkMode ? 'bg-[#0A0A0A]' : 'bg-white'
        }`}
      >
        <Header
          onCartClick={() => setIsCartOpen(true)}
          watchMode={isDarkMode}
          onWatchModeToggle={handleWatchModeToggle}
          onBackToHome={activeCollection ? handleCollectionBack : undefined}
        />
        <main>
          {watchMode ? (
            <WatchShowcase />
          ) : activeCollection ? (
            <CollectionShowcase
              collectionKey={activeCollection}
              onBack={handleCollectionBack}
            />
          ) : (
            <>
              <Hero />
              <About />
              <Philosophy />
              <Collections onCollectionClick={handleCollectionClick} />
              <Newsletter />
              <Catalog />
            </>
          )}
        </main>
        <Footer watchMode={isDarkMode} />
        <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </div>
    </CartProvider>
  );
}

export default App;
