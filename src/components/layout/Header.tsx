'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS, SITE_NAME } from '@/lib/constants';
import { Menu, X } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';


export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="header">
        <div className="header__inner" style={{ flexDirection: 'column', height: 'auto', padding: 'var(--space-4) 0' }}>
          <Link href="/" className="header__logo" style={{ marginBottom: 'var(--space-4)' }}>
            <span className="header__logo-icon">İ</span>
            <span>{SITE_NAME}</span>
          </Link>

          <nav className="header__nav" style={{ display: 'flex', justifyContent: 'center', width: '100%', borderTop: '1px solid var(--color-border-light)', paddingTop: 'var(--space-2)' }}>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`header__nav-link ${
                  pathname === link.href ? 'header__nav-link--active' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div style={{ position: 'absolute', right: 'var(--space-6)', top: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <ThemeSwitcher />
            <button
              className="header__mobile-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Menüyü aç"
              style={{ position: 'static' }}
            >
              <Menu size={24} />
            </button>
          </div>

        </div>
      </header>


      {/* Mobile Navigation */}
      <div
        className={`mobile-nav ${mobileOpen ? 'mobile-nav--open' : ''}`}
        onClick={() => setMobileOpen(false)}
      >
        <div
          className="mobile-nav__panel"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mobile-nav__header">
            <span style={{ fontWeight: 800, fontSize: '1.125rem', color: 'var(--color-primary)' }}>
              {SITE_NAME}
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Menüyü kapat"
              style={{
                width: 40, height: 40, display: 'flex', alignItems: 'center',
                justifyContent: 'center', borderRadius: 8, color: 'var(--color-text-secondary)',
              }}
            >
              <X size={20} />
            </button>
          </div>
          <nav>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`mobile-nav__link ${
                  pathname === link.href ? 'header__nav-link--active' : ''
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
