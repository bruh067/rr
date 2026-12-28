import { useState } from 'react';
import { Container, FluentButton, FluentSurface, SectionHeader } from '../design-system/components';
import {
  GROWTH_PHASES,
  INNOVATION_AREAS,
  PARTNERSHIP_TYPES,
} from '../data/rackroot';

interface StrategyCommitmentSectionProps {
  onStartPartnership: () => void;
}

export function StrategyCommitmentSection({
  onStartPartnership,
}: StrategyCommitmentSectionProps) {
  const [activePhase, setActivePhase] = useState(0);

  return (
    <section id="strategy" className="bg-ink-50 border-b border-ink-100">
      {/* 12 — Innovation, Research & Product Development */}
      <Container className="py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              index="12"
              eyebrow="Innovation & R&D"
              title="Beyond service delivery toward proprietary African technology."
              description="As RACKROOT develops, it intends to explore research, experimentation and proprietary technologies addressing practical challenges in African and global markets."
            />
            <p className="mt-5 text-[12.5px] leading-relaxed text-ink-500 max-w-[46ch]">
              Product development will be guided by validated customer needs, technical
              feasibility, security, intellectual-property ownership, support requirements and a
              sustainable commercial model. Exploratory areas are not presented as launched products.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {INNOVATION_AREAS.map((area, idx) => (
              <FluentSurface
                key={area.title}
                variant="flat"
                className={`p-6 ${idx === INNOVATION_AREAS.length - 1 ? 'sm:col-span-2' : ''}`}
              >
                <div className="font-mono text-[11px] tabular-nums text-teal-700 mb-2">
                  Research Area {String(idx + 1).padStart(2, '0')}
                </div>
                <h3 className="font-display text-[16px] font-semibold text-ink-900">
                  {area.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-ink-600">{area.detail}</p>
              </FluentSurface>
            ))}
          </div>
        </div>
      </Container>

      {/* 14 — Building Strategic Partnerships */}
      <div className="bg-white border-y border-ink-100">
        <Container className="py-20 lg:py-24">
          <SectionHeader
            index="14"
            eyebrow="Strategic Partnerships"
            title="Combining specialist expertise to serve clients across borders."
            description="Partnerships are built on shared standards, clear responsibilities, transparent commercial terms, protection of client interests and measurable value."
            align="split"
            action={
              <FluentButton variant="secondary" size="md" onClick={onStartPartnership}>
                Explore a partnership
              </FluentButton>
            }
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-ink-150">
            {PARTNERSHIP_TYPES.map((p, idx) => (
              <div
                key={p.title}
                className="p-6 border-r border-b border-ink-150 bg-white flex flex-col gap-2.5"
              >
                <span className="font-mono text-[11px] tabular-nums text-ink-400">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-[15px] font-semibold text-ink-900 leading-snug">
                  {p.title}
                </h3>
                <p className="text-[13.5px] leading-[1.6] text-ink-600">{p.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* 15 — Africa-Wide Growth Strategy */}
      <Container className="py-20 lg:py-24">
        <SectionHeader
          index="15"
          eyebrow="Africa-Wide Growth Strategy"
          title="Capability-led expansion, rooted in Kenya."
          description="We prioritise service quality, local market knowledge, compliance, support coverage and sustainable economics over rapid geographic presence."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Expansion Phases */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {GROWTH_PHASES.map((item, idx) => {
              const selected = idx === activePhase;
              return (
                <button
                  key={item.phase}
                  type="button"
                  onClick={() => setActivePhase(idx)}
                  className={`text-left rounded-[6px] p-6 border transition-colors duration-150 cursor-pointer ${
                    selected
                      ? 'bg-ink-950 border-ink-950 text-white'
                      : 'bg-white border-ink-150 text-ink-900 hover:border-brand-600/40'
                  }`}
                >
                  <div
                    className={`font-mono text-[11px] tabular-nums mb-2 ${
                      selected ? 'text-teal-400' : 'text-brand-600'
                    }`}
                  >
                    {item.phase} · {item.horizon}
                  </div>
                  <h3 className="font-display text-[20px] font-semibold leading-snug">
                    {item.region}
                  </h3>
                  <p
                    className={`mt-2.5 text-[14px] leading-[1.6] ${
                      selected ? 'text-ink-300' : 'text-ink-600'
                    }`}
                  >
                    {item.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Minimalist Architectural Expansion Topology SVG */}
          <div className="lg:col-span-5">
            <div className="rounded-[6px] bg-ink-950 border border-white/10 p-6 sm:p-8 text-white">
              <div className="flex items-center justify-between text-[12px] text-ink-400 mb-6 pb-4 border-b border-white/10">
                <span>Expansion Horizon</span>
                <span className="font-mono text-teal-400">
                  {GROWTH_PHASES[activePhase].region}
                </span>
              </div>

              <svg
                viewBox="0 0 360 280"
                className="w-full h-auto"
                role="img"
                aria-label="RACKROOT phased expansion model from Kenya across East Africa, Africa, and global markets"
              >
                {/* Concentric geographic ambition arcs centered on Kenya */}
                <circle
                  cx="205"
                  cy="148"
                  r="118"
                  fill="none"
                  stroke={activePhase === 3 ? '#08A8D0' : '#1E2D3D'}
                  strokeWidth={activePhase === 3 ? '1.75' : '1'}
                  strokeDasharray="4 4"
                />
                <circle
                  cx="205"
                  cy="148"
                  r="82"
                  fill={activePhase >= 2 ? 'rgba(24,72,216,0.10)' : 'none'}
                  stroke={activePhase === 2 ? '#2162EC' : '#243548'}
                  strokeWidth={activePhase === 2 ? '1.75' : '1'}
                />
                <circle
                  cx="205"
                  cy="148"
                  r="46"
                  fill={activePhase >= 1 ? 'rgba(8,168,208,0.12)' : 'none'}
                  stroke={activePhase === 1 ? '#22C3D8' : '#2A4057'}
                  strokeWidth={activePhase === 1 ? '1.75' : '1'}
                />
                <circle
                  cx="205"
                  cy="148"
                  r="14"
                  fill="#1848D8"
                  stroke="#67DAE8"
                  strokeWidth="2"
                />
                <circle cx="205" cy="148" r="4" fill="#FFFFFF" />

                {/* Regional reference nodes */}
                <line x1="205" y1="148" x2="236" y2="122" stroke="#22C3D8" strokeOpacity="0.6" strokeWidth="1" />
                <line x1="205" y1="148" x2="146" y2="195" stroke="#4B85F5" strokeOpacity="0.5" strokeWidth="1" />
                <line x1="205" y1="148" x2="128" y2="122" stroke="#4B85F5" strokeOpacity="0.5" strokeWidth="1" />
                <line x1="205" y1="148" x2="108" y2="70" stroke="#67DAE8" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="2 3" />

                <text x="205" y="178" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
                  Kenya
                </text>
                <text x="242" y="116" fill="#67DAE8" fontSize="10" fontFamily="Public Sans, sans-serif">
                  East Africa
                </text>
                <text x="122" y="116" textAnchor="end" fill="#A4B0C0" fontSize="10" fontFamily="Public Sans, sans-serif">
                  West Africa
                </text>
                <text x="142" y="210" textAnchor="end" fill="#A4B0C0" fontSize="10" fontFamily="Public Sans, sans-serif">
                  Southern Africa
                </text>
                <text x="98" y="62" textAnchor="end" fill="#7B899C" fontSize="10" fontFamily="Public Sans, sans-serif">
                  International
                </text>
              </svg>

              <p className="mt-4 pt-4 border-t border-white/10 text-[12.5px] leading-relaxed text-ink-300">
                {GROWTH_PHASES[activePhase].summary}
              </p>
            </div>
          </div>
        </div>
      </Container>

      {/* 16 — Our Commitment Band */}
      <div className="bg-ink-950 text-white border-t border-white/10">
        <Container className="py-16 lg:py-20">
          <div className="max-w-3xl">
            <div className="text-[13px] font-medium text-teal-400 mb-3">
              16 · Our Commitment
            </div>
            <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.5rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-white">
              “We will measure our work not by complexity alone, but by whether it solves the right
              problem, performs reliably and creates lasting value.”
            </h2>
            <p className="mt-6 text-[15px] leading-[1.7] text-ink-300 max-w-[64ch]">
              Every organisation deserves technology that is thoughtfully designed, responsibly
              secured and built to support its ambitions. RACKROOT approaches each engagement with
              curiosity, engineering discipline and respect for the trust placed in us.
            </p>
            <div className="mt-8 text-[13px] font-medium text-white tracking-[0.04em]">
              RACKROOT · Technology without boundaries.
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
