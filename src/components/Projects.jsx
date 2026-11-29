import React, { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  ExternalLink,
  Film,
  Gamepad2,
  Play,
} from 'lucide-react';
import {
  companyProjects,
  itchGames,
  itchProfileUrl,
  itchTotalGamesCount,
  playStoreGames,
  projectFilterTabs,
} from '../data/portfolioData';

function BannerProjectCard({ item }) {
  const isPlayStore = item.sourceGroup === 'playstore';
  const isLive = isPlayStore && item.status === 'live';
  const isComingSoon = isPlayStore && item.status === 'coming_soon';
  const gameUrl = isPlayStore ? item.playStoreUrl : item.itchUrl;
  const hasLink = Boolean(gameUrl);
  const linkLabel = isPlayStore ? 'Open on Google Play' : 'Play on itch.io';

  const CardWrapper = hasLink ? 'a' : 'article';
  const wrapperProps = hasLink
    ? {
        href: gameUrl,
        target: '_blank',
        rel: 'noopener noreferrer',
      }
    : {};

  return (
    <CardWrapper
      {...wrapperProps}
      className={`tactile-card group flex flex-col overflow-hidden ${
        hasLink ? 'tactile-card-hover cursor-pointer' : ''
      }`}
    >
      {/* 1024x500 Feature Banner */}
      <div
        className="relative aspect-[1024/500] w-full overflow-hidden border-b-2"
        style={{
          backgroundColor: 'var(--screen)',
          borderColor: 'var(--line)',
        }}
      >
        <img
          src={item.bannerImage}
          alt={`${item.title} banner`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span
            className="rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider shadow"
            style={
              isComingSoon
                ? { backgroundColor: 'var(--amber)', color: '#1A1100' }
                : isLive
                  ? { backgroundColor: 'var(--mint)', color: 'var(--mint-ink)' }
                  : { backgroundColor: 'var(--gold)', color: 'var(--gold-ink)' }
            }
          >
            {isPlayStore ? (isLive ? 'Live' : 'Coming Soon') : item.badge}
          </span>
        </div>
      </div>

      {/* Card Body (No tech tags, no breakdown modal, no video demo button) */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p
            className="font-mono text-[11px] font-semibold uppercase tracking-wider"
            style={{ color: 'var(--gold-text)' }}
          >
            {item.genre}
          </p>

          <h4 className="mt-1.5 font-display text-[21px] font-extrabold leading-tight text-[var(--ink)]">
            {item.title}
          </h4>

          <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--muted)]">
            {item.summary}
          </p>
        </div>

        {/* Footer Action */}
        <div
          className="mt-5 flex items-center justify-between gap-3 border-t-2 pt-4"
          style={{ borderColor: 'var(--line)' }}
        >
          {hasLink ? (
            <span
              className="inline-flex items-center gap-1.5 text-xs font-extrabold"
              style={{ color: 'var(--gold-text)' }}
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>{linkLabel}</span>
              <ExternalLink className="h-3 w-3" />
            </span>
          ) : (
            <span className="font-mono text-xs font-semibold text-[var(--muted)]">
              Coming to Google Play
            </span>
          )}
        </div>
      </div>
    </CardWrapper>
  );
}

function CompanyIconCard({ item }) {
  const hasVideo = Boolean(item.videoDemoUrl);

  return (
    <article className="tactile-card flex flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="flex items-start gap-4">
          {/* 1x1 Square Game Icon */}
          <div
            className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 shadow-[0_4px_0_rgba(0,0,0,0.25)] sm:h-24 sm:w-24"
            style={{
              backgroundColor: 'var(--screen)',
              borderColor: 'var(--line)',
            }}
          >
            <img
              src={item.iconImage}
              alt={`${item.title} icon`}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
              <span
                className="rounded-md px-2 py-0.5 font-semibold"
                style={{
                  backgroundColor: 'var(--bg)',
                  color: 'var(--mint)',
                  border: '1px solid var(--line)',
                }}
              >
                {item.company}
              </span>
              <span className="text-[var(--muted)]">
                {item.year} · {item.platform}
              </span>
            </div>

            <h4 className="mt-2 font-display text-lg font-extrabold leading-tight text-[var(--ink)] sm:text-xl">
              {item.title}
            </h4>
            <p className="mt-1 font-mono text-[11px] text-[var(--muted)]">
              {item.role}
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm font-medium leading-relaxed text-[var(--muted)]">
          {item.summary}
        </p>
      </div>

      {/* Company Projects: Only Video Demo button (no Play Store link, no tech tags) */}
      <div
        className="mt-5 flex items-center justify-between gap-3 border-t-2 pt-4"
        style={{ borderColor: 'var(--line)' }}
      >
        {hasVideo ? (
          <a
            href={item.videoDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost-arcade inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold"
          >
            <Film className="h-3.5 w-3.5 text-[var(--mint)]" />
            <span>Video Demo</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[var(--muted)]">
            <Briefcase className="h-3.5 w-3.5 text-[var(--mint)]" />
            <span>Commercial Studio Release</span>
          </span>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState('all');

  const showPlayStore = activeTab === 'all' || activeTab === 'playstore';
  const showItch = activeTab === 'all' || activeTab === 'itch';
  const showCompany = activeTab === 'all' || activeTab === 'company';

  return (
    <section id="projects" className="relative z-10 py-14 sm:py-20">
      <div className="mx-auto max-w-container px-4 sm:px-6">
        {/* Section Header & Filter Tabs */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              SHIPPED GAMES &amp; STUDIO WORK
            </p>
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
              Games I built.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by platform"
            className="flex flex-wrap gap-2"
          >
            {projectFilterTabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className="inline-flex items-center gap-2 rounded-xl border-2 px-3.5 py-2 text-xs font-extrabold transition-all duration-150 active:scale-95"
                  style={
                    isSelected
                      ? {
                          backgroundColor: 'var(--gold)',
                          borderColor: 'var(--gold)',
                          color: 'var(--gold-ink)',
                          boxShadow: 'inset 0 -3px 0 rgba(0,0,0,0.2)',
                        }
                      : {
                          backgroundColor: 'var(--surface)',
                          borderColor: 'var(--line)',
                          color: 'var(--muted)',
                        }
                  }
                >
                  <span>{tab.label}</span>
                  <span
                    className="rounded-md px-1.5 py-0.5 font-mono text-[10px]"
                    style={{
                      backgroundColor: isSelected
                        ? 'rgba(0,0,0,0.16)'
                        : 'var(--bg)',
                      color: isSelected ? 'var(--gold-ink)' : 'var(--muted)',
                    }}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-14">
          {/* 1. Google Play Store Games */}
          {showPlayStore && (
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2.5">
                <Play className="h-4 w-4 text-[var(--mint)]" />
                <h3 className="font-display text-xl font-extrabold text-[var(--ink)] sm:text-2xl">
                  Google Play Store
                </h3>
                <span
                  className="rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--line)',
                  }}
                >
                  Live &amp; Coming Soon · Funmint Games
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {playStoreGames.map((item) => (
                  <BannerProjectCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}

          {/* 2. Best on itch.io (4 best + View More button for all 19 games) */}
          {showItch && (
            <div>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Gamepad2 className="h-4 w-4 text-[var(--gold)]" />
                  <h3 className="font-display text-xl font-extrabold text-[var(--ink)] sm:text-2xl">
                    Best on itch.io
                  </h3>
                  <span
                    className="rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]"
                    style={{
                      backgroundColor: 'var(--surface)',
                      borderColor: 'var(--line)',
                    }}
                  >
                    Best 4 of {itchTotalGamesCount} Games · ELEVEN
                  </span>
                </div>

                <a
                  href={itchProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-arcade inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold"
                >
                  <span>View all {itchTotalGamesCount} games on itch.io</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--gold)]" />
                </a>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {itchGames.map((item) => (
                  <BannerProjectCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}

          {/* 3. Company Projects (1x1 square icons, Video Demo only) */}
          {showCompany && (
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-2.5">
                <Briefcase className="h-4 w-4 text-[var(--mint)]" />
                <h3 className="font-display text-xl font-extrabold text-[var(--ink)] sm:text-2xl">
                  Company Projects
                </h3>
                <span
                  className="rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--line)',
                  }}
                >
                  Commercial Studio Releases
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {companyProjects.map((item) => (
                  <CompanyIconCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
