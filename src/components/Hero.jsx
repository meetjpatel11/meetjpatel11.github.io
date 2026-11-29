import React from 'react';
import {
  ArrowRight,
  ExternalLink,
  Gamepad2,
  Github,
  Linkedin,
  Mail,
  Youtube,
} from 'lucide-react';
import { itchGames, playStoreGames, profileData } from '../data/portfolioData';

const socialIconMap = {
  github: Github,
  linkedin: Linkedin,
  itch: Gamepad2,
  youtube: Youtube,
  email: Mail,
};

export default function Hero() {
  // Showcase top 3 live landscape 1024x500 banners
  const showcasedBuilds = [
    { ...playStoreGames[0], href: playStoreGames[0].playStoreUrl },
    { ...playStoreGames[1], href: playStoreGames[1].playStoreUrl },
    { ...itchGames[0], href: itchGames[0].itchUrl },
  ];

  return (
    <section id="about" className="relative z-10 pb-8 pt-6 sm:pt-10">
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
          {/* Left Column: Avatar, Name, Concise Lede, CTAs, Socials, Stats */}
          <div className="flex flex-col gap-5 pb-2 lg:pb-6">
            {/* Role Badge */}
            <div
              className="inline-flex w-fit items-center gap-2.5 rounded-full border-2 px-3.5 py-1.5"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--line)',
              }}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                  style={{ backgroundColor: 'var(--mint)' }}
                />
                <span
                  className="relative inline-flex h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: 'var(--mint)' }}
                />
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--mint)]">
                {profileData.roleTag}
              </span>
            </div>

            {/* Avatar (Bigger & Prominent) + 2-Tone 3D Display Name */}
            <div className="flex items-center gap-4 sm:gap-6">
              <div
                className="h-28 w-28 shrink-0 overflow-hidden rounded-full border-[3px] shadow-[0_8px_0_rgba(0,0,0,0.32)] sm:h-36 sm:w-36"
                style={{
                  borderColor: 'var(--gold)',
                  backgroundColor: 'var(--surface)',
                }}
              >
                <img
                  src={profileData.avatarUrl}
                  alt={`${profileData.fullName} portrait`}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-6xl lg:text-[66px]">
                <span className="block text-[var(--ink)]">
                  {profileData.firstName}
                </span>
                <span className="name-3d block">{profileData.lastName}</span>
              </h1>
            </div>

            {/* Crisp Value Proposition */}
            <p className="max-w-[34ch] text-xl font-bold leading-[1.3] tracking-[-0.015em] text-[var(--ink)] sm:text-2xl">
              {profileData.lede}
            </p>
            <p className="max-w-[54ch] text-[15px] font-medium leading-relaxed text-[var(--muted)] sm:text-base">
              {profileData.aboutSummary}
            </p>

            {/* Primary CTA + Secondary CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={profileData.primaryCta.href}
                className="btn-arcade inline-flex items-center gap-2 rounded-[14px] px-5 py-3 text-[15px] font-extrabold"
                style={{
                  backgroundColor: 'var(--gold)',
                  color: 'var(--gold-ink)',
                }}
              >
                <span>{profileData.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={profileData.secondaryCta.href}
                className="btn-ghost-arcade inline-flex items-center gap-2 rounded-[14px] px-5 py-3 text-[15px] font-bold"
              >
                <span>{profileData.secondaryCta.label}</span>
              </a>
            </div>

            {/* Compact Social Icon Links */}
            <div className="flex flex-wrap items-center gap-2">
              {profileData.socials.map((social) => {
                const Icon = socialIconMap[social.id] || Mail;
                const isExternal = social.id !== 'email';
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    title={social.label}
                    className="btn-ghost-arcade inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-[var(--muted)] hover:text-[var(--ink)]"
                  >
                    <Icon className="h-3.5 w-3.5 text-[var(--mint)]" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Dashed 3-Stat Strip */}
            <div
              className="mt-1 grid grid-cols-1 gap-4 border-t-2 border-dashed pt-5 sm:grid-cols-3 sm:gap-6"
              style={{ borderColor: 'var(--line)' }}
            >
              {profileData.stats.map((stat) => (
                <div key={stat.label} className="min-w-0">
                  <p className="break-words font-display text-xl font-bold tracking-[-0.02em] text-[var(--ink)] sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[var(--muted)] sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Stacked Landscape Banner Deck linking directly to games */}
          <div className="flex flex-col items-center">
            <div className="w-full max-w-[460px] space-y-3.5">
              {showcasedBuilds.map((build, idx) => {
                const isPlayStore = build.sourceGroup === 'playstore';
                const badgeLabel = isPlayStore
                  ? 'Google Play · Live'
                  : build.badge;

                return (
                  <a
                    key={build.id}
                    href={build.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group relative block w-full overflow-hidden rounded-[20px] border-2 text-left shadow-[0_10px_22px_rgba(0,0,0,0.32)] transition-all duration-200 hover:-translate-y-1 ${
                      idx === 0
                        ? 'sm:-rotate-1'
                        : idx === 1
                          ? 'sm:translate-x-3'
                          : 'sm:rotate-1'
                    }`}
                    style={{
                      backgroundColor: 'var(--screen)',
                      borderColor: idx === 0 ? 'var(--gold)' : 'var(--line)',
                    }}
                  >
                    <div className="relative aspect-[1024/500] w-full overflow-hidden">
                      <img
                        src={build.bannerImage}
                        alt={build.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#090B10]/90 via-[#090B10]/20 to-transparent" />
                      <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-2">
                        <div>
                          <span
                            className="inline-block rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
                            style={{
                              backgroundColor:
                                idx === 0 ? 'var(--mint)' : 'var(--gold)',
                              color:
                                idx === 0
                                  ? 'var(--mint-ink)'
                                  : 'var(--gold-ink)',
                            }}
                          >
                            {badgeLabel}
                          </span>
                          <p className="mt-1 font-display text-sm font-bold text-white sm:text-base">
                            {build.title}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-lg bg-black/65 px-2 py-1 font-mono text-[10px] text-white/90">
                          <span>Play</span>
                          <ExternalLink className="h-2.5 w-2.5" />
                        </span>
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            <p className="mt-3 text-center font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--muted)]">
              Featured live releases · Tap any card to play
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
