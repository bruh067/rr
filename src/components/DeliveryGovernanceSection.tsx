import { useState } from 'react';
import { ChevronRight, Lock, Shield } from 'lucide-react';
import {
  Container,
  FluentDataTable,
  FluentSurface,
  SectionHeader,
} from '../design-system/components';
import {
  CASE_STUDY_STANDARD,
  DELIVERY_STAGES,
  QUALITY_PRINCIPLES,
  RESPONSIBLE_TECH_COMMITMENTS,
} from '../data/rackroot';

export function DeliveryGovernanceSection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStage = DELIVERY_STAGES[activeStepIndex];

  return (
    <section id="delivery" className="bg-white border-b border-ink-100">
      {/* 09 — Our Delivery Process (Interactive 7-stage Framework) */}
      <Container className="py-20 lg:py-24">
        <SectionHeader
          index="09"
          eyebrow="Our Delivery Process"
          title="Seven disciplined stages from discovery through continuous support."
          description="RACKROOT’s intended delivery framework keeps engagements clear, measurable and accountable—tailored to engagement size, technical risk and contract scope."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Stepper Column */}
          <div
            className="lg:col-span-5 flex flex-col border border-ink-150 rounded-[6px] divide-y divide-ink-100 bg-white overflow-hidden"
            role="tablist"
            aria-label="Seven-stage delivery framework"
          >
            {DELIVERY_STAGES.map((stage, idx) => {
              const isSelected = idx === activeStepIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-brand-50 text-ink-950'
                      : 'bg-white text-ink-700 hover:bg-ink-50'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-[12px] tabular-nums font-medium shrink-0 ${
                        isSelected ? 'text-brand-600' : 'text-ink-400'
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span className="font-display text-[15px] font-semibold truncate">
                      {stage.title}
                    </span>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                      isSelected ? 'text-brand-600 translate-x-0.5' : 'text-ink-300'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-7 flex flex-col">
            <FluentSurface variant="tinted" className="p-8 sm:p-10 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 pb-6 border-b border-ink-150">
                  <div className="font-mono text-[13px] tabular-nums text-brand-600 font-medium">
                    Stage {currentStage.step} of 07
                  </div>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {DELIVERY_STAGES.map((s, idx) => (
                      <span
                        key={s.step}
                        className={`h-1.5 rounded-full transition-all duration-150 ${
                          idx === activeStepIndex
                            ? 'w-6 bg-brand-600'
                            : idx < activeStepIndex
                              ? 'w-2.5 bg-brand-300'
                              : 'w-2.5 bg-ink-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="mt-8 font-display text-[30px] font-semibold tracking-[-0.02em] text-ink-950">
                  {currentStage.title}
                </h3>
                <p className="mt-4 text-[17px] leading-[1.65] text-ink-700 max-w-[54ch]">
                  {currentStage.summary}
                </p>

                <div className="mt-8 pt-6 border-t border-ink-150">
                  <div className="text-[12px] font-semibold text-ink-500 mb-2">
                    Typical activities &amp; outputs
                  </div>
                  <p className="text-[15px] leading-[1.6] text-ink-900">
                    {currentStage.activities}
                  </p>
                </div>
              </div>

              <div className="mt-10 pt-5 border-t border-ink-150 flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex((i) => Math.max(0, i - 1))}
                  className="text-[13.5px] font-medium text-ink-600 hover:text-ink-950 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                >
                  Previous stage
                </button>
                <button
                  type="button"
                  disabled={activeStepIndex === DELIVERY_STAGES.length - 1}
                  onClick={() =>
                    setActiveStepIndex((i) => Math.min(DELIVERY_STAGES.length - 1, i + 1))
                  }
                  className="text-[13.5px] font-medium text-brand-600 hover:text-brand-800 disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                >
                  Next stage
                </button>
              </div>
            </FluentSurface>
          </div>
        </div>
      </Container>

      {/* 10 & 11 — Quality, Security, Governance & Responsible Technology */}
      <div className="bg-ink-50 border-y border-ink-100">
        <Container className="py-20 lg:py-24">
          <SectionHeader
            index="10"
            eyebrow="Quality, Security & Governance"
            title="Consistent delivery discipline regardless of project size."
            description="Quality is engineered into every engagement through clear requirements, documented decisions, controlled implementation and validation against agreed outcomes."
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {QUALITY_PRINCIPLES.map((item, idx) => (
                <FluentSurface key={item.title} variant="flat" className="p-5">
                  <div className="font-mono text-[11px] tabular-nums text-ink-400 mb-2">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h3 className="font-display text-[15px] font-semibold text-ink-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-600">
                    {item.detail}
                  </p>
                </FluentSurface>
              ))}
            </div>

            <div className="lg:col-span-5 space-y-5">
              <FluentSurface variant="dark" className="p-7">
                <div className="flex items-center gap-2.5 text-teal-400 text-[13px] font-medium mb-3">
                  <Shield className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Security and privacy principles</span>
                </div>
                <p className="text-[14.5px] leading-[1.7] text-ink-200">
                  Security is a cross-cutting design consideration across all four service pillars.
                  RACKROOT intends to apply least-privilege access, secure configuration,
                  appropriate encryption, asset visibility, logging, backup and recovery planning,
                  vulnerability management and incident-readiness practices according to the
                  solution’s risk and scope.
                </p>
                <div className="mt-5 pt-4 border-t border-white/10 text-[12px] leading-relaxed text-ink-400">
                  Transparency note: RACKROOT does not claim ISO/IEC 27001 certification, a
                  specific vendor partner tier, or a 24/7 security operations centre unless and
                  until independently verifiable status is achieved.
                </div>
              </FluentSurface>

              <FluentSurface variant="flat" className="p-6">
                <div className="flex items-center gap-2 text-[13px] font-semibold text-ink-900 mb-3">
                  <Lock className="w-4 h-4 text-brand-600 shrink-0" aria-hidden="true" />
                  <span>11 · Health, Safety, Privacy &amp; Responsible Technology</span>
                </div>
                <ul className="space-y-3">
                  {RESPONSIBLE_TECH_COMMITMENTS.map((c) => (
                    <li key={c.title} className="text-[13.5px] leading-[1.55] text-ink-600">
                      <span className="font-medium text-ink-900">{c.title}.</span> {c.detail}
                    </li>
                  ))}
                </ul>
              </FluentSurface>
            </div>
          </div>
        </Container>
      </div>

      {/* 13 — Project Experience & Case Studies Standard */}
      <Container className="py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <SectionHeader
              index="13"
              eyebrow="Project Experience & Case Studies"
              title="Our standard: publish only verified, authorised claims."
              description="RACKROOT is at an early foundation stage. This website therefore does not list unverified completed engagements, named customers, project values or unsubstantiated performance statistics."
            />
            <p className="mt-5 text-[14.5px] leading-[1.65] text-ink-600 max-w-[46ch]">
              As client engagements are completed and formally approved for disclosure, each will
              be documented using our six-part evidentiary framework.
            </p>
          </div>

          <div className="lg:col-span-7">
            <FluentDataTable
              keyHeading="Case study element"
              valueHeading="Verification standard"
              rows={CASE_STUDY_STANDARD}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
