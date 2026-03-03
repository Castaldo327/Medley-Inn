'use client';

// ════════════════════════════════════════════════════════════════════════════
// NAVBAR
//
// Behavior:
//   • Transparent over hero images, transitions to solid cream on scroll
//   • Active link highlighting
//   • Fully accessible mobile menu (drawer from right)
//   • "Book Now" CTA always visible
//
// TODO: Update BNB_NAME if not using env var in client context
// ════════════════════════════════════════════════════════════════════════════

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';

// ─── Nav links config ─────────────────────────────────────────────────────────
// TODO: Update hrefs and labels to match final site structure / page names

const NAV_LINKS = [
  { label: 'Rooms',        href: '/rooms' },
  { label: 'Gallery',      href: '/gallery' },
  { label: 'Things To Do', href: '/things-to-do' },
  { label: 'About',        href: '/about' },
  { label: 'Contact',      href: '/contact' },
] as const;

// ─── Component ────────────────────────────────────────────────────────────────

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  // Detect scroll for background transition
  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 60);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Run on mount in case page loads mid-scroll
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Close menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  // Whether we're on the homepage (hero behind nav)
  const isHome = pathname === '/';

  // Nav should be transparent when at top of homepage
  const isTransparent = isHome && !scrolled;

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-500',
          isTransparent
            ? 'bg-transparent'
            : 'bg-[var(--color-cream)] shadow-[var(--shadow-warm)] backdrop-blur-sm'
        )}
        role="banner"
      >
        <div className="container-site">
          <nav
            className={cn(
              'flex items-center justify-between transition-all duration-500',
              isTransparent ? 'h-20' : 'h-16'
            )}
            aria-label="Main navigation"
          >
            {/* ── Logo / Wordmark ── */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group"
              aria-label="Vermont Bed & Breakfast — Home"
            >
              <div
                className={cn(
                  'flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-300',
                  isTransparent
                    ? 'bg-[rgba(245,240,232,0.2)] text-[var(--color-cream)]'
                    : 'bg-[var(--color-parchment)] text-[var(--color-sage)]'
                )}
              >
                <Leaf size={16} strokeWidth={1.5} />
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className={cn(
                    'font-display text-lg font-400 tracking-wide transition-colors duration-300',
                    isTransparent
                      ? 'text-[var(--color-cream)]'
                      : 'text-[var(--color-bark)]'
                  )}
                >
                  {/* TODO: Replace with actual B&B name */}
                  Vermont Inn
                </span>
                <span
                  className={cn(
                    'font-sans text-[0.6rem] tracking-[0.18em] uppercase transition-colors duration-300',
                    isTransparent
                      ? 'text-[rgba(245,240,232,0.7)]'
                      : 'text-[var(--color-stone)]'
                  )}
                >
                  Bed &amp; Breakfast
                </span>
              </div>
            </Link>

            {/* ── Desktop nav links ── */}
            <ul
              className="hidden lg:flex items-center gap-1"
              role="list"
            >
              {NAV_LINKS.map((link) => {
                const isActive = pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        'relative px-3 py-2 font-sans text-[0.8125rem] font-500 tracking-[0.06em] uppercase',
                        'transition-colors duration-200 rounded-sm',
                        'after:absolute after:bottom-0 after:left-3 after:right-3 after:h-px',
                        'after:transition-transform after:duration-200 after:origin-left',
                        isTransparent
                          ? [
                              'text-[rgba(245,240,232,0.85)] hover:text-[var(--color-cream)]',
                              isActive
                                ? 'text-[var(--color-cream)] after:bg-[rgba(245,240,232,0.6)] after:scale-x-100'
                                : 'after:bg-[rgba(245,240,232,0.4)] after:scale-x-0 hover:after:scale-x-100',
                            ]
                          : [
                              'text-[var(--color-bark-light)] hover:text-[var(--color-bark)]',
                              isActive
                                ? 'text-[var(--color-bark)] after:bg-[var(--color-sage)] after:scale-x-100'
                                : 'after:bg-[var(--color-sage)] after:scale-x-0 hover:after:scale-x-100',
                            ]
                      )}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* ── Desktop CTA ── */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/rooms"
                className={cn(
                  'btn btn-sm transition-all duration-300',
                  isTransparent ? 'btn-ghost' : 'btn-primary'
                )}
              >
                Book a Room
              </Link>
            </div>

            {/* ── Mobile menu toggle ── */}
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className={cn(
                'lg:hidden flex items-center justify-center w-10 h-10 rounded-md',
                'transition-colors duration-200',
                isTransparent
                  ? 'text-[var(--color-cream)] hover:bg-[rgba(245,240,232,0.15)]'
                  : 'text-[var(--color-bark)] hover:bg-[var(--color-parchment)]'
              )}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </nav>
        </div>
      </header>

      {/* ── Mobile Menu Overlay ── */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-30 bg-[rgba(44,30,18,0.5)] backdrop-blur-sm lg:hidden"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ── Mobile Menu Drawer ── */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={cn(
          'fixed top-0 right-0 bottom-0 z-50 w-[min(320px,90vw)]',
          'bg-[var(--color-cream)] shadow-[var(--shadow-warm-xl)]',
          'flex flex-col transition-transform duration-400 ease-out lg:hidden',
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        )}
        style={{
          animation: menuOpen ? 'mobile-menu-in 0.35s ease-out' : undefined,
        }}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-[var(--color-parchment-dark)]">
          <Link
            href="/"
            className="flex items-center gap-2"
            onClick={() => setMenuOpen(false)}
          >
            <Leaf size={16} className="text-[var(--color-sage)]" />
            <span className="font-display text-lg text-[var(--color-bark)]">
              Vermont Inn
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center w-9 h-9 rounded-md text-[var(--color-bark)] hover:bg-[var(--color-parchment)] transition-colors"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Drawer links */}
        <nav className="flex-1 px-4 py-6 overflow-y-auto" aria-label="Mobile navigation">
          <ul className="flex flex-col gap-1" role="list">
            {NAV_LINKS.map((link, i) => {
              const isActive = pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      'flex items-center px-4 py-3 rounded-md',
                      'font-sans text-[0.9rem] font-500 tracking-[0.04em] uppercase',
                      'transition-all duration-150',
                      isActive
                        ? 'bg-[var(--color-parchment)] text-[var(--color-bark)] font-600'
                        : 'text-[var(--color-bark-light)] hover:bg-[var(--color-parchment)] hover:text-[var(--color-bark)]'
                    )}
                    style={{ animationDelay: `${i * 50}ms` }}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Divider */}
          <div className="hr-warm my-6" />

          {/* CTA */}
          <Link
            href="/rooms"
            className="btn btn-primary w-full justify-center"
            onClick={() => setMenuOpen(false)}
          >
            Book a Room
          </Link>

          {/* Contact snippet */}
          <div className="mt-6 px-4 text-center">
            <p className="font-sans text-xs text-[var(--color-stone)] tracking-wide">
              Questions? Call us at
            </p>
            <a
              href={`tel:${process.env.NEXT_PUBLIC_BNB_PHONE ?? '(802) 555-0100'}`}
              className="font-display text-lg text-[var(--color-bark)] hover:text-[var(--color-gold)] transition-colors"
            >
              {/* TODO: Replace with real phone number in .env.local */}
              (802) 555-0100
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}