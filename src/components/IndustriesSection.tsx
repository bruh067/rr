import { useState } from 'react';
import { Container, FluentSurface, SectionHeader } from '../design-system/components';
import { ECOSYSTEM_ROLES, INDUSTRIES } from '../data/rackroot';

type DomainFilter = 'All' | 'Regulated' | 'Critical' | 'Operations' | 'Enterprise';

const FILTERS: { id: DomainFilter; label: string }[] = [
  { id: 'All', label: 'All sectors' },
  { id: 'Regulated', label: 'Regulated & critical' },
  { id: 'Operations', label: 'Industrial & operations' },
  { id: 'Enterprise', label: 'Enterprise & commerce' },
];

export function IndustriesSection() {
  const [filter, setFilter] = useState<DomainFilter>('All');

  const filtered = INDUSTRIES.filter((item) => {
    if (filter === 'All') return true;
    if (filter === 'Regulated') return item.domain === 'Regulated' || item.domain === 'Critical' || item.domain === 'Public Sector';
    if (filter === 'Operations') return item.domain === 'Operations' || item.domain === 'Primary' || item.domain === 'Infrastructure';
    return item.domain === 'Enterprise' || item.domain === 'Commerce' || item.domain === 'Institutional';
  });

  return (
    <section id="industries" className="bg-white border-b border-ink-100">
      {/* 06 — Industries We Serve */}
      <Container className="py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeader
            index="06"
            eyebrow="Industries We Serve"
            title="Adapted to operating context, risk profile and digital maturity."
            description="Target markets and use cases aligned with RACKROOT’s four service pillars."
          />

          {/* Interactive Filter Controls — functional segmented buttons */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[4px] bg-ink-50 border border-ink-150 shrink-0 self-start lg:self-end"
            role="group"
            aria-label="Filter industries by domain"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-3 py-1.5 text-[12.5px] font-medium rounded-[3px] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-white text-ink-950 fluent-shadow-xs'
                      : 'text-ink-600 hover:text-ink-950'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((sector) => (
            <FluentSurface
              key={sector.name}
              variant="flat"
              interactive
              className="p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="text-[12px] text-ink-500 mb-2">
                  {sector.domain}
                  <span className="mx-1.5 text-ink-200" aria-hidden="true">·</span>
                  Target sector
                </div>
                <h3 className="font-display text-[17px] font-semibold text-ink-900 leading-snug">
                  {sector.name}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-ink-600">
                  {sector.focus}
                </p>
              </div>
            </FluentSurface>
          ))}
        </div>

        <p className="mt-6 text-[12.5px] text-ink-500">
          Profile note: The sectors above represent target markets and intended use cases, not a
          claim of an existing named client portfolio.
        </p>
      </Container>

      {/* 08 — Technology Ecosystem & Delivery Partners */}
      <div className="bg-ink-50 border-t border-ink-100">
        <Container className="py-20 lg:py-24">
          <SectionHeader
            index="08"
            eyebrow="Technology Ecosystem & Delivery Partners"
            title="How our integrated partner model works."
            description="No single technology provider can address every requirement. RACKROOT combines internal engineering capability with trusted specialist providers, distributors, cloud platforms, cybersecurity vendors, connectivity providers and implementation partners."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-ink-150 bg-white">
            {ECOSYSTEM_ROLES.map((item, idx) => (
              <div
                key={item.role}
                className={`p-6 border-r border-b border-ink-150 flex flex-col gap-3 ${
                  item.role === 'RACKROOT' ? 'bg-brand-50/50' : 'bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tabular-nums text-ink-400">
                    Role {String(idx + 1).padStart(2, '0')}
                  </span>
                  {item.role === 'RACKROOT' && (
                    <span className="text-[11px] font-semibold text-brand-600">
                      Lead Coordinator
                    </span>
                  )}
                </div>
                <h3 className="font-display text-[17px] font-semibold text-ink-900">
                  {item.role}
                </h3>
                <p className="text-[14px] leading-[1.6] text-ink-600">
                  {item.responsibility}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-[12.5px] leading-relaxed text-ink-500 max-w-[78ch]">
            Partner selection evaluates technical fit, security posture, service quality, support
            capability, commercial transparency and alignment with client requirements. Partner
            names, authorisations and certifications are listed only after formal confirmation.
          </p>
        </Container>
      </div>
    </section>
  );
}
