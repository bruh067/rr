import { ArrowUpRight, Cloud, Cpu, Network, ShieldCheck } from 'lucide-react';
import { BrandMark, Container, FluentButton } from '../design-system/components';
import { PDF_PROFILE_URL, SERVICE_PILLARS, type ServicePillar } from '../data/rackroot';

interface HeroProps {
  onSelectPillar: (pillarId: ServicePillar['id']) => void;
  onStartConversation: () => void;
}

const PILLAR_ICONS: Record<ServicePillar['id'], React.ReactNode> = {
  infrastructure: <Network className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />,
  cloud: <Cloud className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />,
  cybersecurity: <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />,
  iot: <Cpu className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />,
};

export function Hero({ onSelectPillar, onStartConversation }: HeroProps) {
  return (
    <section
      id="top"
      className="relative bg-ink-950 text-white overflow-hidden border-b border-white/10"
    >
      {/* Subtle architectural coordinate grid & concentric rings echoing the PDF cover */}
      <div className="absolute inset-0 enterprise-grid-dark opacity-70 pointer-events-none" aria-hidden="true" />
      <svg
        className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 w-[760px] h-[760px] md:w-[900px] md:h-[900px] opacity-90"
        viewBox="0 0 900 900"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="rrCoverGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1848D8" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#08A8D0" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0B1219" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="450" cy="450" r="420" fill="url(#rrCoverGlow)" />
        <circle cx="450" cy="450" r="395" stroke="#1E3A5F" strokeOpacity="0.45" strokeWidth="1" />
        <circle cx="450" cy="450" r="315" stroke="#1E4B7A" strokeOpacity="0.55" strokeWidth="1" />
        <circle cx="450" cy="450" r="235" stroke="#08A8D0" strokeOpacity="0.28" strokeWidth="1" />
      </svg>

      <Container className="relative z-10 pt-16 pb-14 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Dominant Corporate Proposition */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="flex items-center gap-3 text-[13px] text-ink-300 mb-6 tracking-[0.01em]">
              <span className="text-teal-400 font-medium">Enterprise Technology Solutions</span>
              <span className="text-white/25" aria-hidden="true">·</span>
              <span>Kenya · Africa · Global</span>
            </div>

            <h1 className="font-display text-[clamp(2.5rem,4.4vw,4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-white max-w-[16ch]">
              Intelligence in Every Connection.
            </h1>

            <p className="mt-6 text-[17px] leading-[1.65] text-ink-300 max-w-[58ch]">
              RACKROOT brings together IT &amp; digital infrastructure, cloud &amp; platform
              engineering, cybersecurity &amp; digital trust, and IoT &amp; intelligent systems—engineered
              to operate as one resilient, connected environment.
            </p>

            {/* Primary CTA + Secondary Action */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <FluentButton
                variant="primary"
                size="lg"
                iconRight="arrow"
                onClick={onStartConversation}
              >
                Start a conversation
              </FluentButton>

              <FluentButton
                variant="inverse-outline"
                size="lg"
                href={PDF_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                iconRight="external"
              >
                View company profile PDF
              </FluentButton>
            </div>

            {/* Quiet brand discipline line */}
            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-ink-400">
              <span>Technology without boundaries</span>
              <span className="text-white/20" aria-hidden="true">·</span>
              <span>Security by design</span>
              <span className="text-white/20" aria-hidden="true">·</span>
              <span>One unified technology partner</span>
            </div>
          </div>

          {/* Right Column — Precision Connected Architecture Diagram featuring PDF Logo */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[8px] border border-white/12 bg-[#0F1824]/90 p-6 sm:p-8 fluent-shadow-md">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-2.5">
                  <BrandMark size={24} />
                  <span className="font-display text-[14px] font-semibold tracking-[0.06em] text-white">
                    RACKROOT
                  </span>
                </div>
                <span className="text-[12px] text-ink-400">Connected Architecture</span>
              </div>

              {/* Clean architectural hub-and-pillar visual */}
              <div className="relative py-2">
                {/* Connecting hairlines SVG behind the grid */}
                <svg
                  className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 400 260"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M110 72 L200 130 M290 72 L200 130 M110 188 L200 130 M290 188 L200 130"
                    stroke="url(#nodeLink)"
                    strokeWidth="1.25"
                    strokeDasharray="3 4"
                  />
                  <defs>
                    <linearGradient id="nodeLink" x1="0" y1="0" x2="400" y2="260" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#1848D8" stopOpacity="0.8" />
                      <stop offset="1" stopColor="#08A8D0" stopOpacity="0.8" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {SERVICE_PILLARS.map((pillar) => (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => onSelectPillar(pillar.id)}
                      className="group text-left rounded-[6px] border border-white/10 bg-[#131F2E]/95 p-4 transition-colors duration-150 hover:border-teal-400/55 hover:bg-[#172638] cursor-pointer focus-visible:outline-teal-400"
                    >
                      <div className="flex items-center justify-between mb-3">
                        {PILLAR_ICONS[pillar.id]}
                        <span className="font-mono text-[11px] tabular-nums text-ink-400 group-hover:text-teal-300 transition-colors">
                          {pillar.code}
                        </span>
                      </div>
                      <div className="font-display text-[14px] font-semibold text-white leading-snug">
                        {pillar.shortTitle}
                      </div>
                      <div className="mt-1 text-[12px] text-ink-400 leading-relaxed">
                        {pillar.scopeTag}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Central unified core badge below grid */}
                <div className="mt-4 rounded-[6px] border border-white/10 bg-white/[0.03] px-4 py-3 flex items-center justify-between gap-4">
                  <div className="text-[12px] text-ink-300 leading-snug">
                    <span className="text-white font-medium">Unified Delivery Principle</span>
                    <span className="block text-ink-400 mt-0.5">
                      Infrastructure, cloud, security &amp; devices engineered together.
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-teal-400 shrink-0" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[12px] text-ink-400">
                <span>4 integrated service pillars</span>
                <span className="font-mono tabular-nums text-ink-300">7-stage delivery</span>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Horizontal 4-Pillar Quick Access Strip — full width below the hero split */}
      <div className="relative z-10 border-t border-white/10 bg-ink-900/65">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {SERVICE_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => onSelectPillar(pillar.id)}
                className="group py-5 px-0 sm:px-5 first:sm:pl-0 last:sm:pr-0 text-left flex items-center justify-between gap-3 transition-colors duration-150 hover:bg-white/[0.03] cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="font-mono text-[11px] tabular-nums text-teal-400 mb-1">
                    Pillar {pillar.code}
                  </div>
                  <div className="font-display text-[14px] font-medium text-white truncate">
                    {pillar.title}
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-ink-400 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-400"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
