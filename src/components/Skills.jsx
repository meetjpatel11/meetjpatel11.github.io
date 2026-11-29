import React from 'react';
import { Cpu, Layers, Network, Rocket, Sparkles } from 'lucide-react';
import { skillsData, skillsSectionCopy } from '../data/portfolioData';

const iconMap = {
  cpu: Cpu,
  network: Network,
  layers: Layers,
  sparkles: Sparkles,
  rocket: Rocket,
};

export default function Skills() {
  const featuredGroup = skillsData[0];
  const secondaryGroups = skillsData.slice(1);
  const FeaturedIcon = iconMap[featuredGroup.iconKey] || Cpu;

  return (
    <section id="skills" className="relative z-10 py-14 sm:py-20">
      <div className="mx-auto max-w-container px-4 sm:px-6">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
            {skillsSectionCopy.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
            {skillsSectionCopy.title}
          </h2>
          <p className="max-w-[52ch] text-base font-medium text-[var(--muted)]">
            {skillsSectionCopy.subtitle}
          </p>
        </div>

        {/* Asymmetric 2-Column Split */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[0.92fr_1.48fr] lg:items-start">
          {/* Left Featured Engine Card */}
          <div
            className="tactile-card p-6"
            style={{ borderColor: 'var(--gold)' }}
          >
            <div className="flex items-center gap-3.5">
              <span
                className="btn-arcade flex h-12 w-12 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: 'var(--gold)',
                  color: 'var(--gold-ink)',
                }}
              >
                <FeaturedIcon className="h-6 w-6" />
              </span>
              <div>
                <p
                  className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em]"
                  style={{ color: 'var(--gold-text)' }}
                >
                  {featuredGroup.tag}
                </p>
                <h3 className="font-display text-xl font-extrabold text-[var(--ink)]">
                  {featuredGroup.title}
                </h3>
              </div>
            </div>

            <p className="mt-4 text-sm font-medium leading-relaxed text-[var(--muted)]">
              {featuredGroup.summary}
            </p>

            <div
              className="mt-5 flex flex-wrap gap-2 border-t-2 border-dashed pt-5"
              style={{ borderColor: 'var(--line)' }}
            >
              {featuredGroup.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-xl border-2 px-3 py-1.5 font-mono text-xs font-semibold text-[var(--ink)]"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--line)',
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Right Structured Capability Rows */}
          <div className="tactile-card overflow-hidden">
            {secondaryGroups.map((group, idx) => {
              const Icon = iconMap[group.iconKey] || Layers;
              return (
                <div
                  key={group.id}
                  className="p-5 sm:p-6"
                  style={
                    idx > 0
                      ? { borderTop: '2px solid var(--line)' }
                      : undefined
                  }
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2"
                      style={{
                        backgroundColor: 'var(--bg)',
                        borderColor: 'var(--line)',
                        color: 'var(--mint)',
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-extrabold text-[var(--ink)]">
                          {group.title}
                        </h3>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                          · {group.tag}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-[var(--muted)]">
                        {group.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border px-2.5 py-1 font-mono text-xs font-medium text-[var(--ink)]"
                        style={{
                          backgroundColor: 'var(--bg-2)',
                          borderColor: 'var(--line)',
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
