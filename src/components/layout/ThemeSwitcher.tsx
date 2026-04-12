'use client';

import { useState, useEffect } from 'react';
import { Palette, Check } from 'lucide-react';

const THEMES = [
  {
    name: 'Asil Bordo',
    id: 'bordo',
    primary: '#70011D',
    primaryLight: '#941A33',
    primaryDark: '#480112',
    accent: '#D4A843'
  },
  {
    name: 'Bereket Yeşili',
    id: 'green',
    primary: '#2D5A27',
    primaryLight: '#408038',
    primaryDark: '#1A3316',
    accent: '#D4A843'
  },
  {
    name: 'Güneş Altını',
    id: 'gold',
    primary: '#D4A843',
    primaryLight: '#E8C968',
    primaryDark: '#B8922E',
    accent: '#70011D'
  },
  {
    name: 'Toprak Kahvesi',
    id: 'brown',
    primary: '#5D4037',
    primaryLight: '#795548',
    primaryDark: '#3E2723',
    accent: '#D4A843'
  }
];

export default function ThemeSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState('bordo');

  useEffect(() => {
    // Force Bordo if it's the first visit, if the saved theme is invalid, 
    // or if we need to migration (versioning the theme setting)
    const CURRENT_THEME_VERSION = 'v2'; // Increment this to force a reset
    const savedTheme = localStorage.getItem('site-theme');
    const themeVersion = localStorage.getItem('site-theme-version');
    
    const isValidTheme = THEMES.some(t => t.id === savedTheme);
    
    if (!isValidTheme || themeVersion !== CURRENT_THEME_VERSION) {
      applyTheme('bordo');
      localStorage.setItem('site-theme-version', CURRENT_THEME_VERSION);
    } else {
      applyTheme(savedTheme!);
    }
  }, []);

  const applyTheme = (themeId: string) => {
    const theme = THEMES.find(t => t.id === themeId);
    if (!theme) return;

    const root = document.documentElement;
    root.style.setProperty('--color-primary', theme.primary);
    root.style.setProperty('--color-primary-light', theme.primaryLight);
    root.style.setProperty('--color-primary-dark', theme.primaryDark);
    root.style.setProperty('--color-accent', theme.accent);
    
    // Auto-generate tints for softer UI elements
    root.style.setProperty('--color-primary-50', `${theme.primary}15`);
    root.style.setProperty('--color-primary-100', `${theme.primary}33`);
    
    localStorage.setItem('site-theme', themeId);
    setActiveTheme(themeId);
  };

  return (
    <div style={{ position: 'relative' }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="btn btn--outline btn--sm"
        style={{ padding: '0.4rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--color-border)' }}
        title="Tema Değiştir"
      >
        <Palette size={20} />
      </button>

      {isOpen && (
        <div 
          className="card animate-fade-in" 
          style={{ 
            position: 'absolute', top: '100%', right: 0, marginTop: 'var(--space-2)',
            zIndex: 1000, minWidth: '220px', padding: 'var(--space-4)',
            boxShadow: 'var(--shadow-xl)', border: '1px solid var(--color-border)'
          }}
        >
          <h4 style={{ fontSize: 'var(--font-size-sm)', marginBottom: 'var(--space-4)', color: 'var(--color-text)' }}>
            Site Teması Seçin
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            {THEMES.map(theme => (
              <button
                key={theme.id}
                onClick={() => applyTheme(theme.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                  padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-md)',
                  background: activeTheme === theme.id ? 'var(--color-bg-alt)' : 'transparent',
                  border: '1px solid transparent', cursor: 'pointer', textAlign: 'left',
                  transition: 'all 0.2s', width: '100%'
                }}
              >
                <div style={{ 
                  width: '24px', height: '24px', borderRadius: '50%', 
                  background: theme.primary, border: '2px solid white', boxShadow: '0 0 0 1px #eee'
                }} />
                <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: activeTheme === theme.id ? 700 : 500 }}>
                  {theme.name}
                </span>
                {activeTheme === theme.id && <Check size={14} style={{ marginLeft: 'auto', color: 'var(--color-primary)' }} />}
              </button>
            ))}
          </div>
          
          <div style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border-light)' }}>
            <button 
              onClick={() => setIsOpen(false)}
              className="btn btn--primary btn--sm" 
              style={{ width: '100%', fontSize: 'var(--font-size-xs)' }}
            >
              Uygula
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
