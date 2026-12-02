'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NERIUM_PROFILE } from '@/data/profile';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#highlights', label: 'Highlights' },
  { href: '#contact', label: 'Contact' }
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-subtle/80 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg pr-2"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/40 bg-gradient-to-br from-accent to-accent-strong text-sm font-black tracking-tight text-canvas shadow-sm">
            N
          </span>
          <span className="text-base font-extrabold tracking-widest text-ink">
            {NERIUM_PROFILE.brand}
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wider text-ink-secondary transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden min-h-[40px] items-center rounded-full border border-accent/50 bg-accent/10 px-5 text-xs font-bold uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-canvas sm:inline-flex"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-subtle bg-surface text-ink transition-colors hover:border-accent/50 lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="border-t border-subtle bg-surface/95 px-4 pb-5 pt-3 backdrop-blur-md lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-ink-secondary transition-colors hover:bg-elevated hover:text-accent"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="amber-pill-cta mt-2 inline-flex min-h-[44px] items-center justify-center rounded-full px-5 text-xs font-extrabold uppercase tracking-wider"
            >
              Let&apos;s Talk
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
