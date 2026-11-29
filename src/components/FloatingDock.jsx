import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { navLinks } from '../data/portfolioData';

/**
 * Floating bottom navigation dock that stays hidden while the top header is visible,
 * and smoothly reveals once the visitor scrolls past the top header.
 */
export default function FloatingDock({ visible }) {
  const [activeId, setActiveId] = useState('about');

  useEffect(() => {
    const ids = navLinks.map((item) => item.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -52% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Quick section dock"
      aria-hidden={!visible}
      className={`fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-[18px] border-2 p-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.38)] transition-all duration-200 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-6 opacity-0'
      }`}
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--line)',
      }}
    >
      {navLinks.map((link) => {
        const isActive = activeId === link.id;
        return (
          <a
            key={link.id}
            href={link.href}
            tabIndex={visible ? 0 : -1}
            className="whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-extrabold transition-all duration-150 sm:px-3.5 sm:text-[13px]"
            style={
              isActive
                ? {
                    backgroundColor: 'var(--gold)',
                    color: 'var(--gold-ink)',
                    boxShadow: 'inset 0 -3px 0 rgba(0,0,0,0.2)',
                  }
                : {
                    color: 'var(--muted)',
                  }
            }
          >
            <span className="sm:hidden">{link.shortLabel}</span>
            <span className="hidden sm:inline">{link.label}</span>
          </a>
        );
      })}

      <span
        aria-hidden="true"
        className="mx-0.5 h-5 w-[2px] rounded-full"
        style={{ backgroundColor: 'var(--line)' }}
      />

      <button
        type="button"
        onClick={scrollToTop}
        tabIndex={visible ? 0 : -1}
        aria-label="Scroll back to top"
        title="Back to top"
        className="inline-flex h-8 w-8 items-center justify-center rounded-xl text-[var(--muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--ink)]"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </nav>
  );
}
