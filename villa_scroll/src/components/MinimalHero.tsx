'use client';

import React, { useEffect, useState } from 'react';

interface MinimalHeroProps {
  onNavigate?: (sectionIndex: number) => void;
}

export const MinimalHero: React.FC<MinimalHeroProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Fixed Minimal Navbar (blurs on scroll) */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 px-6 md:px-12 py-5 flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? 'bg-neutral-950/60 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        <a
          href="#top"
          className="text-sm md:text-base font-medium tracking-[0.22em] uppercase text-white"
        >
          VILLA LUMINA
        </a>

        <nav className="flex items-center gap-6 md:gap-8 text-xs uppercase tracking-[0.18em] text-white/80">
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => onNavigate?.(0)}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Architecture
          </button>
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => onNavigate?.(2)}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Interiors
          </button>
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => onNavigate?.(5)}
            className="hover:text-white transition-colors cursor-pointer"
          >
            Garden
          </button>
          <a
            href="https://wa.me/914000000000?text=Hello%20VILLA%20LUMINA%2C%20I%20would%20like%20to%20book%20a%20design%20consultation."
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 border border-white/30 rounded-full hover:bg-white hover:text-neutral-950 transition-colors"
          >
            WhatsApp
          </a>
        </nav>
      </header>

      {/* Minimal Hero Section overlaid on top of the pinned canvas */}
      <section
        id="top"
        className="absolute top-0 left-0 right-0 z-30 h-screen w-full flex items-end justify-center pb-12 pointer-events-none"
      >
        <div className="flex flex-col items-center gap-3 text-white/75">
          <span className="text-[0.68rem] uppercase tracking-[0.26em]">
            Scroll to explore
          </span>
          <div className="w-px h-10 bg-white/30 overflow-hidden relative">
            <div className="w-full h-1/2 bg-white animate-bounce" />
          </div>
        </div>
      </section>
    </>
  );
};
