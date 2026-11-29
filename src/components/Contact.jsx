import React, { useState } from 'react';
import {
  Check,
  Copy,
  FileText,
  Gamepad2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Youtube,
} from 'lucide-react';
import {
  contactSectionCopy,
  footerData,
  profileData,
} from '../data/portfolioData';

const BLOCK_COLORS = ['#FF4F5E', '#2CEAA3', '#FFCA3A', '#38BDF8'];

function createInitialGrid() {
  return Array.from({ length: 16 }, (_, i) => (i * 3 + (i % 4)) % BLOCK_COLORS.length);
}

function findConnectedCells(grid, startIdx) {
  const targetColor = grid[startIdx];
  const visited = new Set([startIdx]);
  const queue = [startIdx];

  while (queue.length > 0) {
    const curr = queue.shift();
    const row = Math.floor(curr / 4);
    const col = curr % 4;

    const neighbors = [
      row > 0 ? curr - 4 : -1,
      row < 3 ? curr + 4 : -1,
      col > 0 ? curr - 1 : -1,
      col < 3 ? curr + 1 : -1,
    ];

    for (const next of neighbors) {
      if (next >= 0 && !visited.has(next) && grid[next] === targetColor) {
        visited.add(next);
        queue.push(next);
      }
    }
  }

  return Array.from(visited);
}

const plaqueIconMap = {
  github: Github,
  linkedin: Linkedin,
  itch: Gamepad2,
  youtube: Youtube,
  resume: FileText,
  email: Mail,
};

export default function Contact({ theme }) {
  const [copied, setCopied] = useState(false);
  const [grid, setGrid] = useState(createInitialGrid);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [lastBurst, setLastBurst] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profileData.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const scorePoints = (indices) => {
    const gained = indices.length > 1 ? indices.length * 10 : 5;
    setGrid((prev) =>
      prev.map((colorIdx, idx) =>
        indices.includes(idx)
          ? Math.floor(Math.random() * BLOCK_COLORS.length)
          : colorIdx
      )
    );
    setScore((prev) => {
      const next = prev + gained;
      setBestScore((best) => Math.max(best, next));
      return next;
    });
    setLastBurst(`+${gained}`);
  };

  const handleBlockTap = (idx) => {
    const cluster = findConnectedCells(grid, idx);
    scorePoints(cluster);
  };

  const handleGamepadPulse = () => {
    const randIdx = Math.floor(Math.random() * grid.length);
    const cluster = findConnectedCells(grid, randIdx);
    scorePoints(cluster);
  };

  const handleResetGame = () => {
    setGrid(createInitialGrid());
    setScore(0);
    setLastBurst('');
  };

  // 5 social plaques (No Google Play) + Resume
  const wallPlaques = [
    ...profileData.socials.filter((s) => s.id !== 'email'),
    { id: 'resume', label: 'Resume', url: profileData.resumeUrl },
    profileData.socials.find((s) => s.id === 'email'),
  ].filter(Boolean);

  return (
    <section id="contact" className="relative z-10 pb-28 pt-14 sm:pt-20">
      <div className="mx-auto max-w-container px-4 sm:px-6">
        {/* Header + Availability + Quick Copy Email */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              {contactSectionCopy.eyebrow}
            </p>
            <h2 className="max-w-2xl font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl lg:text-[44px]">
              {contactSectionCopy.title}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span
              className="inline-flex items-center gap-2 rounded-full border-2 px-3.5 py-2 text-xs font-bold text-[var(--ink)]"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--line)',
              }}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: 'var(--mint)' }}
              />
              <span>{profileData.availability}</span>
            </span>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-arcade inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold"
              style={{
                backgroundColor: copied ? 'var(--mint)' : 'var(--gold)',
                color: copied ? 'var(--mint-ink)' : 'var(--gold-ink)',
              }}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>{contactSectionCopy.copiedLabel}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{contactSectionCopy.copyLabel}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Unique Illustrated Developer Room + Playable Mini-Game */}
        <div
          className="relative mt-8 overflow-hidden rounded-[26px] border-2 shadow-[0_12px_0_rgba(0,0,0,0.26)]"
          style={{
            borderColor: 'var(--line)',
            backgroundColor: 'var(--wall)',
          }}
        >
          {/* Ambient Lamp Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-10 top-6 h-72 w-72 rounded-full blur-2xl"
            style={{ background: 'var(--lamp)' }}
          />

          {/* Upper Wall Area: Window + Clickable Framed Plaques + Clock/Shelf */}
          <div className="relative grid grid-cols-1 gap-6 px-5 pb-6 pt-7 sm:px-8 lg:grid-cols-[200px_1fr_170px] lg:items-center">
            {/* Night / Day Window (Fixed overflow-hidden & internal centering) */}
            <div
              className="relative mx-auto hidden h-36 w-44 overflow-hidden rounded-2xl border-4 p-3 shadow-inner lg:block"
              style={{
                borderColor: 'var(--wood)',
                background:
                  'linear-gradient(180deg, var(--sky) 0%, var(--sky-2) 100%)',
              }}
            >
              {theme === 'dark' ? (
                <div className="relative h-full w-full">
                  <span className="absolute right-3 top-2 h-7 w-7 rounded-full bg-[#FFE28A] shadow-[0_0_16px_rgba(255,226,138,0.6)]" />
                  <span className="absolute right-1 top-1.5 h-6 w-6 rounded-full bg-[var(--sky)]" />
                  <span className="absolute left-3 top-4 h-1.5 w-1.5 rounded-full bg-white/80" />
                  <span className="absolute left-12 top-9 h-1 w-1 rounded-full bg-white/70" />
                  <span className="absolute bottom-4 left-6 h-1.5 w-1.5 rounded-full bg-white/80" />
                </div>
              ) : (
                <div className="relative h-full w-full">
                  <span className="absolute right-3 top-2 h-7 w-7 rounded-full bg-[#FFD166]" />
                  <span className="absolute left-2 top-8 h-5 w-14 rounded-full bg-white/90" />
                  <span className="absolute right-4 bottom-4 h-4 w-12 rounded-full bg-white/80" />
                </div>
              )}
              {/* Window Pane Divider confined inside the window frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 h-1 -translate-y-1/2"
                style={{ backgroundColor: 'var(--wood)' }}
              />
            </div>

            {/* Hanging Framed Social Plaques (Without Google Play) */}
            <div>
              <p className="mb-3 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                Click any wall plaque to connect
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {wallPlaques.map((plaque) => {
                  const Icon = plaqueIconMap[plaque.id] || Mail;
                  const isExternal = plaque.id !== 'email';
                  return (
                    <a
                      key={plaque.id}
                      href={plaque.url}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="btn-ghost-arcade group flex items-center gap-2.5 rounded-xl px-3.5 py-3 shadow-[0_4px_0_rgba(0,0,0,0.22)] transition-transform hover:-translate-y-1"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[var(--gold-text)]" />
                      <span className="truncate text-xs font-extrabold sm:text-sm">
                        {plaque.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Trophy & 60 FPS Shelf */}
            <div className="hidden flex-col items-center justify-center gap-2 lg:flex">
              <div
                className="flex items-end gap-3 rounded-t-xl px-4 pb-1 pt-3"
                style={{ backgroundColor: 'var(--wall-2)' }}
              >
                <div className="flex flex-col items-center">
                  <span className="rounded-md bg-[var(--gold)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--gold-ink)]">
                    60 FPS
                  </span>
                  <span className="mt-1 h-4 w-3 bg-[var(--amber)]" />
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[var(--mint)] bg-[var(--surface)] font-mono text-[10px] font-bold text-[var(--mint)]">
                  C#
                </div>
              </div>
              <div
                className="h-2.5 w-32 rounded-full"
                style={{ backgroundColor: 'var(--wood)' }}
              />
            </div>
          </div>

          {/* Wainscoting & Desk Surface with Playable Monitor Mini-Game */}
          <div
            className="relative border-t-4 px-5 pb-6 pt-5 sm:px-8"
            style={{
              backgroundColor: 'var(--wain)',
              borderColor: 'var(--wood)',
            }}
          >
            <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 md:flex-row md:items-end md:justify-center">
              {/* Desk Monitor: Playable UNITY · BLOCKS Mini-Game */}
              <div className="w-full max-w-[330px]">
                <div
                  className="rounded-2xl border-4 p-3 shadow-[0_10px_0_rgba(0,0,0,0.3)]"
                  style={{
                    backgroundColor: 'var(--screen)',
                    borderColor: 'var(--line)',
                  }}
                >
                  {/* Monitor HUD */}
                  <div
                    className="mb-2.5 flex items-center justify-between border-b pb-2 font-mono text-[11px]"
                    style={{ borderColor: 'var(--line)' }}
                  >
                    <span
                      className="font-semibold"
                      style={{ color: 'var(--mint)' }}
                    >
                      {contactSectionCopy.miniGameTitle}
                    </span>
                    <div className="flex items-center gap-2">
                      {lastBurst && (
                        <span
                          className="font-bold"
                          style={{ color: 'var(--amber)' }}
                        >
                          {lastBurst}
                        </span>
                      )}
                      <span className="text-[#F4F2ED]">
                        SCORE {String(score).padStart(3, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={handleResetGame}
                        aria-label="Reset mini-game score"
                        title="Reset"
                        className="rounded p-0.5 text-[#A3B4C8] hover:text-white"
                      >
                        <RotateCcw className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  {/* 4x4 Interactive Color-Block Grid */}
                  <div className="grid grid-cols-4 gap-1.5">
                    {grid.map((colorIdx, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleBlockTap(idx)}
                        aria-label={`Clear block ${idx + 1}`}
                        className="h-9 rounded-lg shadow-[inset_0_-3px_0_rgba(0,0,0,0.28)] transition-transform duration-100 hover:brightness-110 active:scale-90"
                        style={{ backgroundColor: BLOCK_COLORS[colorIdx] }}
                      />
                    ))}
                  </div>

                  <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-[#A3B4C8]">
                    <span>{contactSectionCopy.miniGameHint}</span>
                    <span>BEST {String(bestScore).padStart(3, '0')}</span>
                  </div>
                </div>

                {/* Monitor Stand */}
                <div
                  className="mx-auto h-3 w-10"
                  style={{ backgroundColor: 'var(--surface-2)' }}
                />
                <div
                  className="mx-auto h-2 w-24 rounded-full"
                  style={{ backgroundColor: 'var(--line)' }}
                />
              </div>

              {/* Interactive Gamepad */}
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={handleGamepadPulse}
                  aria-label="Gamepad power clear mini-game"
                  className="btn-arcade flex items-center gap-2.5 rounded-2xl border-2 px-4 py-3 text-left shadow-[0_6px_0_rgba(0,0,0,0.28)]"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--line)',
                    color: 'var(--ink)',
                  }}
                >
                  <Gamepad2
                    className="h-6 w-6"
                    style={{ color: 'var(--gold)' }}
                  />
                  <div className="leading-tight">
                    <span className="block font-display text-xs font-extrabold">
                      Tap Gamepad
                    </span>
                    <span
                      className="font-mono text-[10px]"
                      style={{ color: 'var(--mint)' }}
                    >
                      Clear combo!
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Wooden Desk Top */}
            <div
              className="mx-auto mt-3 h-3 max-w-3xl rounded-full"
              style={{ backgroundColor: 'var(--wood)' }}
            />
          </div>
        </div>

        {/* Footer with Direct Contact Details */}
        <footer className="mt-10 flex flex-col items-center gap-3 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-bold text-[var(--ink)]">
            <a
              href={`mailto:${profileData.email}`}
              className="inline-flex items-center gap-1.5 underline decoration-[var(--gold)] decoration-2 underline-offset-4 hover:text-[var(--gold-text)]"
            >
              <Mail className="h-4 w-4 text-[var(--gold)]" />
              <span>{profileData.email}</span>
            </a>
            <span className="hidden text-[var(--muted)] sm:inline">·</span>
            <a
              href={`tel:${profileData.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-[var(--mint)]"
            >
              <Phone className="h-4 w-4 text-[var(--mint)]" />
              <span>{profileData.phone}</span>
            </a>
            <span className="hidden text-[var(--muted)] sm:inline">·</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--muted)]">
              <MapPin className="h-4 w-4 text-[var(--amber)]" />
              <span>{footerData.address}</span>
            </span>
          </div>

          <p className="font-mono text-[11px] font-medium text-[var(--muted)]">
            {footerData.copyright}
          </p>
        </footer>
      </div>
    </section>
  );
}
