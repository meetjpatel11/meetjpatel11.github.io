import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Lock, MapPin } from 'lucide-react';
import {
  experienceData,
  experienceSectionCopy,
  profileData,
} from '../data/portfolioData';

/**
 * Interactive Career Level Map inspired by sumitmaurya0402-hue.github.io ("Four levels so far").
 * Visitors click numbered level nodes along a winding game-map path or use Prev/Next controls.
 */
export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(experienceData.length - 1);
  const activeLevel = experienceData[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => Math.min(experienceData.length - 1, prev + 1));
  };

  return (
    <section id="experience" className="relative z-10 py-14 sm:py-20">
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            {experienceSectionCopy.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
            {experienceSectionCopy.title}
          </h2>
          <p className="max-w-[52ch] text-base font-medium text-[var(--muted)]">
            {experienceSectionCopy.subtitle}
          </p>
        </div>

        {/* Interactive Winding Game-Level Map */}
        <div className="tactile-card mt-8 overflow-hidden p-5 sm:p-7">
          <div className="relative">
            {/* Desktop Winding Road SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 120"
              className="pointer-events-none hidden h-28 w-full md:block"
              preserveAspectRatio="none"
            >
              <path
                d="M 60 72 C 160 15, 230 105, 320 55 C 410 15, 480 105, 570 55 C 660 15, 730 105, 820 55 C 890 20, 940 60, 960 60"
                fill="none"
                stroke="var(--line)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M 60 72 C 160 15, 230 105, 320 55 C 410 15, 480 105, 570 55 C 660 15, 730 105, 820 55"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="10 10"
              />
            </svg>

            {/* Level Nodes Row (4 Levels + Next Locked Level) */}
            <div className="grid grid-cols-2 gap-4 md:absolute md:inset-0 md:grid-cols-5 md:items-center">
              {experienceData.map((item, idx) => {
                const isSelected = idx === activeIndex;
                const isCurrent = Boolean(item.isCurrent);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="group flex flex-col items-center gap-2 text-center focus:outline-none"
                  >
                    <div
                      className={`relative flex h-14 w-14 items-center justify-center rounded-full border-[3px] font-display text-base font-extrabold shadow-[0_5px_0_rgba(0,0,0,0.28)] transition-transform duration-150 group-hover:scale-105 ${
                        isSelected ? 'ring-4 ring-white/80' : ''
                      }`}
                      style={
                        isCurrent
                          ? {
                              backgroundColor: 'var(--gold)',
                              borderColor: '#FFFFFF',
                              color: 'var(--gold-ink)',
                            }
                          : {
                              backgroundColor: 'var(--mint)',
                              borderColor: isSelected
                                ? '#FFFFFF'
                                : 'var(--bg)',
                              color: 'var(--mint-ink)',
                            }
                      }
                    >
                      {isCurrent ? (
                        <img
                          src={profileData.avatarUrl}
                          alt="Current level avatar"
                          className="h-full w-full rounded-full object-cover"
                        />
                      ) : (
                        <span>{item.level}</span>
                      )}
                    </div>

                    <div>
                      <p className="font-display text-xs font-bold text-[var(--ink)] sm:text-sm">
                        {item.shortLabel}
                      </p>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                        {item.shortDate}
                      </p>
                    </div>
                  </button>
                );
              })}

              {/* Dashed Locked Next Level Node */}
              <div className="flex flex-col items-center gap-2 text-center opacity-75">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed"
                  style={{
                    borderColor: 'var(--muted)',
                    backgroundColor: 'var(--bg)',
                    color: 'var(--muted)',
                  }}
                >
                  <Lock className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-display text-xs font-bold text-[var(--muted)] sm:text-sm">
                    Next level
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                    Loading…
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Live-Updating Active Level Detail Panel */}
          <div
            aria-live="polite"
            className="mt-6 rounded-2xl border-2 p-5 sm:p-6 md:mt-8"
            style={{
              backgroundColor: 'var(--bg-2)',
              borderColor: 'var(--line)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider"
                  style={
                    activeLevel.isCurrent
                      ? {
                          backgroundColor: 'var(--gold)',
                          color: 'var(--gold-ink)',
                        }
                      : {
                          backgroundColor: 'var(--mint)',
                          color: 'var(--mint-ink)',
                        }
                  }
                >
                  {activeLevel.status}
                </span>
                <span className="font-mono text-xs text-[var(--muted)]">
                  {activeLevel.period}
                </span>
              </div>

              {/* Prev / Next Controls */}
              <div className="flex items-center gap-2">
                <span className="mr-1 font-mono text-xs font-semibold text-[var(--muted)]">
                  {activeIndex + 1} / {experienceData.length}
                </span>
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={activeIndex === 0}
                  aria-label="Previous level"
                  className="btn-ghost-arcade inline-flex h-9 w-9 items-center justify-center rounded-xl disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={activeIndex === experienceData.length - 1}
                  aria-label="Next level"
                  className="btn-ghost-arcade inline-flex h-9 w-9 items-center justify-center rounded-xl disabled:opacity-40"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-3">
              <h3 className="font-display text-xl font-extrabold text-[var(--ink)] sm:text-2xl">
                {activeLevel.role}
              </h3>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-bold text-[var(--muted)]">
                <span style={{ color: 'var(--gold-text)' }}>
                  {activeLevel.organization}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {activeLevel.location}
                </span>
              </p>
            </div>

            <p className="mt-3 max-w-3xl text-sm font-medium leading-relaxed text-[var(--ink)]/90 sm:text-base">
              {activeLevel.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {activeLevel.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border px-2.5 py-1 font-mono text-xs font-medium text-[var(--ink)]"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--line)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
