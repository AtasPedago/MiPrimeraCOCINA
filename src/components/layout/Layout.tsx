import type { ReactNode } from 'react';
import { TrackingEvents, initMetaPixel } from '../../services/tracking';
import { useEffect } from 'react';

interface LayoutProps {
  children: ReactNode;
  className?: string;
}

export function Layout({ children, className = '' }: LayoutProps) {
  useEffect(() => {
    initMetaPixel();
    TrackingEvents.pageView();
  }, []);

  return (
    <div className={`min-h-screen bg-ivory ${className}`}>
      <header className="fixed top-0 left-0 right-0 z-40 bg-ivory/95 backdrop-blur-sm border-b border-sand/50">
        <nav className="container-page flex items-center justify-between h-16 lg:h-20" aria-label="Navegación principal">
          <div className="flex items-center gap-3">
            <span className="font-playfair heading-md text-charcoal">Mi Primera Cocina</span>
          </div>
        </nav>
      </header>
      <main className="pt-16 lg:pt-20 min-h-screen" id="main-content" tabIndex={-1}>
        {children}
      </main>
      <footer className="border-t border-sand/50 bg-white">
        <div className="container-page py-8 lg:py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="font-lato body-sm text-charcoal/60">
              Mi Primera Cocina — 100 recetas para aprender a cocinar desde cero
            </p>
            <div className="flex items-center gap-6">
              <a href="/privacidad" className="font-dm body-sm text-charcoal/60 hover:text-olive transition-colors">
                Privacidad
              </a>
              <a href="/terminos" className="font-dm body-sm text-charcoal/60 hover:text-olive transition-colors">
                Términos
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}