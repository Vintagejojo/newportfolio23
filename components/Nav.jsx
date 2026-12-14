'use client';
import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-14 transition-all duration-200 ${
        scrolled
          ? 'bg-surface/95 backdrop-blur-sm border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-content mx-auto px-6 h-full flex items-center justify-between">
        <a
          href="#"
          className="font-mono text-sm text-text-secondary hover:text-text-primary transition-colors"
        >
          jordan roland
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs text-text-secondary hover:text-text-primary transition-colors uppercase tracking-widest"
            >
              {link.label}
            </a>
          ))}
          {/* Add your resume PDF to /public/resume.pdf */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs px-4 py-2 border border-accent text-accent hover:bg-accent hover:text-white transition-colors"
          >
            Resume ↓
          </a>
        </nav>

        <button
          className="md:hidden font-mono text-xl text-text-secondary hover:text-text-primary transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? '×' : '≡'}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-surface border-b border-border">
          <nav className="max-w-content mx-auto px-6 py-6 flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-sm text-text-secondary hover:text-text-primary transition-colors uppercase tracking-widest"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-accent"
            >
              Resume ↓
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
