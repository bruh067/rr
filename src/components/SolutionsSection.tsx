import { Check, Cloud, Cpu, Network, ShieldCheck } from 'lucide-react';
import {
  Container,
  FluentButton,
  FluentDataTable,
  SectionHeader,
} from '../design-system/components';
import {
  SERVICE_PILLARS,
  TECHNICAL_CAPABILITY_MATRIX,
  type ServicePillar,
} from '../data/rackroot';

interface SolutionsSectionProps {
  activePillarId: ServicePillar['id'];
  onChangePillar: (id: ServicePillar['id']) => void;
  onRequestScope: (topic: string) => void;
}

const PILLAR_ICONS: Record<ServicePillar['id'], React.ReactNode> = {
  infrastructure: <Network className="w-5 h-5 shrink-0" aria-hidden="true" />,
  cloud: <Cloud className="w-5 h-5 shrink-0" aria-hidden="true" />,
  cybersecurity: <ShieldCheck className="w-5 h-5 shrink-0" aria-hidden="true" />,
  iot: <Cpu className="w-5 h-5 shrink-0" aria-hidden="true" />,
};

export function SolutionsSection({
  activePillarId,
  onChangePillar,
  onRequestScope,
}: SolutionsSectionProps) {
  const activePillar =
    SERVICE_PILLARS.find((p) => p.id === activePillarId) ?? SERVICE_PILLARS[0];

  return (
    <section id="solutions" className="bg-ink-950 text-white border-b border-white/10">
      <Container className="py-20 lg:py-24">
        <SectionHeader
          index="05"
          eyebrow="What We Do"
          title="Four connected service pillars."
          description="Each discipline can be delivered independently or combined into a broader transformation programme under one unified engineering standard."
          tone="dark"
          align="split"
        />

        {/* Fluent Segmented Pillar Selector */}
        <div
          className="mt-12 flex flex-wrap gap-2 border-b border-white/12 pb-px"
          role="tablist"
          aria-label="RACKROOT service pillars"
        >
          {SERVICE_PILLARS.map((pillar) => {
            const isActive = pillar.id === activePillar.id;
            return (
              <button
                key={pillar.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`pillar-panel-${pillar.id}`}
                id={`pillar-tab-${pillar.id}`}
                onClick={() => onChangePillar(pillar.id)}
                className={`relative px-4 sm:px-5 py-3.5 text-[14px] font-medium whitespace-nowrap shrink-0 flex items-center gap-2.5 transition-colors duration-150 cursor-pointer focus-visible:outline-teal-400 ${
                  isActive
                    ? 'text-white'
                    : 'text-ink-400 hover:text-ink-100'
                }`}
              >
                <span className="font-mono text-[11px] tabular-nums opacity-75">
                  {pillar.code}
                </span>
                <span>{pillar.shortTitle}</span>
                {isActive && (
                  <span
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-teal-400"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Pillar Deep-Dive Panel */}
        <div
          role="tabpanel"
          id={`pillar-panel-${activePillar.id}`}
          aria-labelledby={`pillar-tab-${activePillar.id}`}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 rounded-[6px] border border-white/10 bg-[#101925] p-8">
            <div>
              <div className="w-11 h-11 rounded-[6px] bg-brand-600/20 border border-brand-400/30 text-teal-400 flex items-center justify-center mb-6">
                {PILLAR_ICONS[activePillar.id]}
              </div>
              <div className="text-[12px] font-medium text-teal-400 mb-2">
                Service Pillar {activePillar.code} · {activePillar.scopeTag}
              </div>
              <h3 className="font-display text-[26px] font-semibold leading-[1.2] tracking-[-0.015em] text-white">
                {activePillar.title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.7] text-ink-300">
                {activePillar.summary}
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
              <FluentButton
                variant="inverse"
                size="md"
                iconRight="arrow"
                onClick={() => onRequestScope(activePillar.title)}
              >
                Discuss this pillar
              </FluentButton>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activePillar.capabilities.map((cap) => (
              <div
                key={cap.title}
                className="rounded-[6px] border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 hover:bg-white/[0.04] transition-colors duration-150"
              >
                <div className="flex items-start gap-3">
                  <Check
                    className="w-4 h-4 text-teal-400 mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display text-[15px] font-semibold text-white leading-snug">
                      {cap.title}
                    </h4>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-300">
                      {cap.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 07 — Solutions & Technical Capabilities Matrix */}
        <div className="mt-20 pt-16 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                index="07"
                eyebrow="Technical Capabilities"
                title="Technology-agnostic selection guided by requirements."
                description="Our technical capability framework develops across architecture, implementation, integration and operational support. Platforms are selected according to client requirements, interoperability, security, lifecycle support and total cost of ownership."
                tone="dark"
              />
              <p className="mt-6 text-[12.5px] leading-relaxed text-ink-400 max-w-[46ch]">
                Specific platforms, tools and certifications are stated in proposals only where
                RACKROOT or its named delivery partners can demonstrate current competence.
              </p>
            </div>

            <div className="lg:col-span-7">
              <FluentDataTable
                keyHeading="Capability area"
                valueHeading="Solution scope"
                rows={TECHNICAL_CAPABILITY_MATRIX}
                tone="dark"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
