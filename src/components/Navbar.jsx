import React, { useState } from 'react';
import { FileDown, Menu, Moon, Play, Sun, X } from 'lucide-react';
import { navLinks, profileData } from '../data/portfolioData';

export default function Navbar({ theme, onToggleTheme, headerRef }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header ref={headerRef} id="top-header" className="relative z-30 py-4">
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <div
          className="flex items-center justify-between gap-3 rounded-[18px] border-2 px-3 py-2 shadow-[0_8px_0_rgba(0,0,0,0.25)] transition-colors"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--line)',
          }}
        >
          {/* Left Brand Plaque */}
          <a href="#about" className="flex items-center gap-3 rounded-xl pr-2">
            <span
              className="btn-arcade flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-extrabold"
              style={{
                backgroundColor: 'var(--gold)',
                color: 'var(--gold-ink)',
              }}
            >
              {profileData.initials}
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm font-bold text-[var(--ink)]">
                {profileData.fullName}
              </p>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                UNITY DEV · {profileData.location}
              </p>
            </div>
          </a>

          {/* Center Nav Links (Desktop) */}
          <nav
            aria-label="Top Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="rounded-xl px-3 py-2 text-sm font-bold text-[var(--muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--ink)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Controls: Theme Toggle, Resume, Primary CTA */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
              }
              title={theme === 'dark' ? 'Studio Paper (Light)' : 'Engine Forge (Dark)'}
              className="btn-ghost-arcade inline-flex h-10 w-10 items-center justify-center rounded-xl"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[var(--amber)]" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--ink)]" />
              )}
            </button>

            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-arcade hidden items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider sm:inline-flex"
            >
              <FileDown className="h-3.5 w-3.5 text-[var(--mint)]" />
              <span>{profileData.resumeLabel}</span>
            </a>

            <a
              href="#projects"
              className="btn-arcade inline-flex items-center gap-1.5 rounded-[14px] px-3.5 py-2.5 text-sm font-extrabold"
              style={{
                backgroundColor: 'var(--gold)',
                color: 'var(--gold-ink)',
              }}
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span className="hidden sm:inline">Play projects</span>
            </a>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="btn-ghost-arcade inline-flex h-10 w-10 items-center justify-center rounded-xl lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div
            className="mt-2 rounded-2xl border-2 p-3 shadow-xl lg:hidden"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--line)',
            }}
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-bold text-[var(--ink)] transition-colors hover:bg-[var(--surface-2)]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={profileData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-1 inline-flex items-center gap-2 rounded-xl border-2 border-[var(--line)] px-3.5 py-2.5 text-sm font-bold text-[var(--mint)]"
              >
                <FileDown className="h-4 w-4" />
                <span>{profileData.resumeLabel}</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
