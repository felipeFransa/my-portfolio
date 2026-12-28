'use client';

import { useEffect, useRef, useState } from 'react';
import { ThemeToggle } from './ThemeToggle';

const NAV_LINKS = [
  { label: 'Projetos', href: '#projetos' },
  { label: 'Competências', href: '#skills' },
  { label: 'Contato', href: '#contato' },
];

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  // Some ao descer a página e volta ao subir
  useEffect(() => {
    let lastY = window.scrollY;
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 40);
      if (Math.abs(y - lastY) > 6) {
        setIsHidden(y > lastY && y > 400);
        lastY = y;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Menu aberto: fecha com Escape, clique fora ou ao passar para desktop
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    };
    const handlePointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const handleDesktop = () => setIsOpen(false);

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    desktop.addEventListener('change', handleDesktop);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      desktop.removeEventListener('change', handleDesktop);
    };
  }, [isOpen]);

  return (
    <header
      ref={headerRef}
      data-scrolled={isScrolled || isOpen}
      data-open={isOpen}
      data-hidden={isHidden && !isOpen}
      className="site-header fixed inset-x-0 top-0 z-50"
    >
      <div className="container-page flex h-[68px] items-center gap-3 lg:h-[84px] lg:gap-8">
        <a href="#inicio" className="mr-auto py-2 text-[19px] font-bold [font-stretch:112%]">
          Felipe França
        </a>

        <nav aria-label="Navegação principal" className="hidden gap-7 text-base lg:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="link-sweep">
              {link.label}
            </a>
          ))}
        </nav>

        <ThemeToggle />

        <button
          ref={toggleButtonRef}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          className="burger -mr-2 grid h-11 w-11 place-content-center gap-1.5 lg:hidden"
        >
          <span className="block h-0.5 w-6 bg-current" />
          <span className="block h-0.5 w-6 bg-current" />
        </button>
      </div>

      <div id="mobile-navigation" data-open={isOpen} className="mobile-menu lg:hidden">
        <nav aria-label="Navegação móvel" className="overflow-hidden">
          <div className="container-page flex flex-col pb-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="display border-t border-line py-4 text-[28px]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
};
