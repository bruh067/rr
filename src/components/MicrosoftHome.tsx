import { useEffect, useState } from 'react';
import {
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Compass,
  Mail,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { CardArtwork } from './MicrosoftArtwork';
import { Reveal } from './Reveal';
import { ScrollParallax } from './ScrollParallax';
import { SERVICE_PILLARS, type ServicePillar } from '../data/rackroot';
import type { DrawerTopic } from './Navbar';

interface MicrosoftHomeProps {
  onOpenDrawer: (topic: DrawerTopic) => void;
}

const PILLAR_CARD_COPY: Record<
  ServicePillar['id'],
  { headline: string; copy: string; cta: string }
> = {
  infrastructure: {
    headline: 'IT & Digital Infrastructure',
    copy: 'Workplaces, structured LAN/WAN networks, systems integration, managed support and continuity foundations built for dependable operations.',
    cta: 'Explore infrastructure',
  },
  cloud: {
    headline: 'Cloud & Platform Engineering',
    copy: 'Readiness strategy, scalable landing zones, migration, DevOps automation and hybrid connectivity optimised for security and cost.',
    cta: 'Explore cloud',
  },
  cybersecurity: {
    headline: 'Cybersecurity & Digital Trust',
    copy: 'Posture assessments, network segmentation, identity governance, endpoint protection and monitoring readiness across your estate.',
    cta: 'Explore security',
  },
  iot: {
    headline: 'IoT & Intelligent Systems',
    copy: 'Sensor integration, telemetry platforms, edge-to-cloud workflows and connected automation linking physical operations to digital insight.',
    cta: 'Explore IoT',
  },
};

const ORG_CARDS: {
  kind: 'delivery' | 'industries' | 'governance' | 'partnerships';
  title: string;
  copy: string;
  cta: string;
  topic: DrawerTopic;
}[] = [
  {
    kind: 'delivery',
    title: 'Seven-stage delivery process',
    copy: 'A disciplined engagement framework spanning discovery, architecture, proposal, implementation, validation, handover and support.',
    cta: 'View delivery process',
    topic: { kind: 'delivery' },
  },
  {
    kind: 'industries',
    title: 'Industries we serve',
    copy: 'Tailored to operating context, risk profile and digital maturity across nine target sectors—from fintech and healthcare to agriculture.',
    cta: 'Browse industries',
    topic: { kind: 'industries' },
  },
  {
    kind: 'governance',
    title: 'Quality, security & governance',
    copy: 'Least-privilege access, thoughtful design reviews and clear documentation built into every engagement from start to finish.',
    cta: 'Read standards',
    topic: { kind: 'governance' },
  },
  {
    kind: 'partnerships',
    title: 'Strategic partnerships',
    copy: 'Working alongside leading technology providers, engineering specialists and research partners to deliver complete outcomes.',
    cta: 'Partner with us',
    topic: { kind: 'strategy', tab: 'partnerships' },
  },
];

export function MicrosoftHome({ onOpenDrawer }: MicrosoftHomeProps) {
  const [strategySlide, setStrategySlide] = useState(0);
  const [strategyPaused, setStrategyPaused] = useState(false);

  const strategySlides = [
    {
      id: 'africa',
      imageSrc: '/src/assets/images/spotlight_africa_growth_1798535524316.jpg',
      imageAlt:
        'Orbital twilight view of East and Southern Africa illuminated by cyan connectivity corridors under a cobalt sky',
      title: 'Regional & global growth',
      body: 'Capability-led expansion rooted in East Africa—serving cross-border organisations through trusted local partnerships and international standards.',
      cta: 'Explore growth approach',
      onClick: () => onOpenDrawer({ kind: 'strategy', tab: 'growth' }),
    },
    {
      id: 'innovation',
      imageSrc: '/src/assets/images/spotlight_innovation_rd_1798535523783.jpg',
      imageAlt:
        'Precision dark anodized server hardware blades, smoked glass planes, and cobalt-cyan optical fibers on an obsidian studio surface',
      title: 'Innovation & applied engineering',
      body: 'Exploring practical security tools, connected IoT systems, cloud-native software and smarter workflows built around real needs.',
      cta: 'Explore focus areas',
      onClick: () => onOpenDrawer({ kind: 'strategy', tab: 'innovation' }),
    },
  ];

  useEffect(() => {
    if (strategyPaused) return;
    const t = window.setInterval(() => {
      setStrategySlide((prev) => (prev + 1) % strategySlides.length);
    }, 7500);
    return () => window.clearInterval(t);
  }, [strategyPaused, strategySlides.length]);

  const activeStrategy = strategySlides[strategySlide];

  return (
    <div className="bg-white">
      {/* 1. First 4-Column Card Grid — Service Pillars */}
      <section aria-label="Core service pillars" className="pt-8 lg:pt-14 pb-12 lg:pb-20">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
            {SERVICE_PILLARS.map((pillar, idx) => {
              const meta = PILLAR_CARD_COPY[pillar.id];
              return (
                <Reveal key={pillar.id} delayMs={idx * 75} className="h-full">
                  <article className="group bg-white fluent-shadow-sm flex flex-col h-full overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 hover:fluent-shadow-md">
                    <button
                      type="button"
                      onClick={() => onOpenDrawer({ kind: 'pillar', pillarId: pillar.id })}
                      className="block w-full aspect-[16/9] overflow-hidden cursor-pointer shrink-0"
                      aria-label={meta.headline}
                    >
                      <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                        <CardArtwork kind={pillar.id} />
                      </div>
                    </button>
                    <div className="p-5 sm:p-6 flex flex-col flex-1">
                      <h2 className="font-display text-[20px] sm:text-[22px] font-semibold leading-[1.25] tracking-[-0.015em] text-ink-950">
                        {meta.headline}
                      </h2>
                      <p className="mt-2.5 sm:mt-3 text-[14px] sm:text-[14.5px] leading-[1.55] text-ink-700 flex-1">
                        {meta.copy}
                      </p>
                      <div className="mt-5 sm:mt-6 pt-1">
                        <button
                          type="button"
                          onClick={() => onOpenDrawer({ kind: 'pillar', pillarId: pillar.id })}
                          className="h-10 px-4 bg-brand-600 text-white text-[14px] font-semibold rounded-[2px] hover:bg-brand-700 active:bg-brand-800 active:scale-[0.98] transition-all duration-150 cursor-pointer"
                        >
                          {meta.cta}
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Mid-Page Full-Width Highlight Banner — "Built around one connected system" */}
      <section aria-label="About RACKROOT highlight" className="pb-12 lg:pb-20">
        <div className="max-w-[1600px] mx-auto px-0 sm:px-8 lg:px-14">
          <Reveal>
            <div className="group relative w-full overflow-hidden bg-gradient-to-br from-ink-950 via-brand-950 to-ink-900">
              <div className="relative w-full h-[210px] sm:h-[320px] lg:h-[460px]">
                <ScrollParallax range={34}>
                  <img
                    src="/src/assets/images/spotlight_connected_system_1798535523802.jpg"
                    alt="Software architects collaborating over system diagrams inside a modern blue-hour glass enterprise studio"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover object-center sm:object-right transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </ScrollParallax>
                <div
                  className="absolute inset-0 bg-gradient-to-r from-ink-950/55 via-ink-950/15 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              <div className="hidden lg:flex absolute inset-0 items-center px-16 pointer-events-none">
                <div className="pointer-events-auto max-w-[440px] bg-white p-10 fluent-shadow-md">
                  <h2 className="font-display text-[32px] font-semibold leading-[1.18] tracking-[-0.02em] text-ink-950">
                    Built around one connected system
                  </h2>
                  <p className="mt-3.5 text-[15px] leading-[1.6] text-ink-700">
                    Infrastructure, applications, data, devices and people cannot be treated as
                    isolated concerns. RACKROOT unites them under a single accountable partner.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => onOpenDrawer({ kind: 'about' })}
                      className="h-10 px-5 bg-brand-600 text-white text-[14px] font-semibold rounded-[2px] hover:bg-brand-700 active:scale-[0.98] transition-all duration-150 cursor-pointer"
                    >
                      About RACKROOT
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenDrawer({ kind: 'governance' })}
                      className="cta-arrow inline-flex items-center gap-1 text-[14px] font-semibold text-brand-600 hover:underline underline-offset-4 cursor-pointer"
                    >
                      <span>Our standards</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:hidden bg-white px-5 sm:px-0 py-6 sm:py-7 border-b border-ink-100">
              <h2 className="font-display text-[24px] sm:text-[26px] font-semibold leading-[1.2] text-ink-950">
                Built around one connected system
              </h2>
              <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.6] text-ink-700">
                Infrastructure, applications, data, devices and people cannot be treated as isolated
                concerns. RACKROOT unites them under a single accountable partner.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                <button
                  type="button"
                  onClick={() => onOpenDrawer({ kind: 'about' })}
                  className="h-10 px-5 bg-brand-600 text-white text-[14px] font-semibold rounded-[2px] hover:bg-brand-700 active:scale-[0.98] transition-all duration-150 cursor-pointer"
                >
                  About RACKROOT
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDrawer({ kind: 'governance' })}
                  className="cta-arrow inline-flex items-center gap-1 text-[14px] font-semibold text-brand-600 hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>Our standards</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. "For organisations" Heading + Second 4-Column Card Grid */}
      <section aria-label="For organisations" className="pb-12 lg:pb-20">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-14">
          <Reveal>
            <h2 className="font-display text-[25px] sm:text-[28px] lg:text-[32px] font-semibold tracking-[-0.02em] text-ink-950 mb-5 sm:mb-6">
              For organisations
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
            {ORG_CARDS.map((card, idx) => (
              <Reveal key={card.kind} delayMs={idx * 75} className="h-full">
                <article className="group bg-white fluent-shadow-sm flex flex-col h-full overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1 hover:fluent-shadow-md">
                  <button
                    type="button"
                    onClick={() => onOpenDrawer(card.topic)}
                    className="block w-full aspect-[16/9] overflow-hidden cursor-pointer shrink-0"
                    aria-label={card.title}
                  >
                    <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                      <CardArtwork kind={card.kind} />
                    </div>
                  </button>
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <h3 className="font-display text-[19px] sm:text-[21px] font-semibold leading-[1.25] tracking-[-0.015em] text-ink-950">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 sm:mt-3 text-[14px] sm:text-[14.5px] leading-[1.55] text-ink-700 flex-1">
                      {card.copy}
                    </p>
                    <div className="mt-5 sm:mt-6 pt-1">
                      <button
                        type="button"
                        onClick={() => onOpenDrawer(card.topic)}
                        className="h-10 px-4 bg-brand-600 text-white text-[14px] font-semibold rounded-[2px] hover:bg-brand-700 active:scale-[0.98] transition-all duration-150 cursor-pointer"
                      >
                        {card.cta}
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bottom Secondary Full-Width Spotlight Carousel — Strategy & Innovation */}
      <section aria-label="Growth strategy and innovation" className="pb-10 sm:pb-12">
        <div className="max-w-[1600px] mx-auto px-0 sm:px-8 lg:px-14">
          <Reveal>
            <div className="relative w-full overflow-hidden bg-gradient-to-br from-ink-950 via-brand-950 to-ink-900">
              <div className="relative w-full h-[210px] sm:h-[320px] lg:h-[440px]">
                <ScrollParallax range={32}>
                  {strategySlides.map((slide, idx) => (
                    <img
                      key={slide.id}
                      src={slide.imageSrc}
                      alt={slide.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      style={{
                        animationPlayState:
                          idx === strategySlide && !strategyPaused ? 'running' : 'paused',
                      }}
                      className={`absolute inset-0 w-full h-full object-cover object-center sm:object-right transition-opacity duration-700 ${
                        idx === strategySlide
                          ? 'opacity-100 hero-kenburns'
                          : 'opacity-0 pointer-events-none'
                      }`}
                    />
                  ))}
                </ScrollParallax>
                <div
                  className="absolute inset-0 bg-gradient-to-r from-ink-950/50 via-ink-950/10 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/15 pointer-events-none"
                  aria-hidden="true"
                >
                  <div
                    key={activeStrategy.id}
                    style={{ animationPlayState: strategyPaused ? 'paused' : 'running' }}
                    className="h-full rackroot-brand-rule hero-progress"
                  />
                </div>
              </div>

              <div className="hidden lg:flex absolute inset-0 items-center px-16 pointer-events-none">
                <div className="pointer-events-auto max-w-[440px] bg-white p-10 fluent-shadow-md">
                  <div key={activeStrategy.id} className="hero-card-enter">
                    <h2 className="font-display text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink-950">
                      {activeStrategy.title}
                    </h2>
                    <p className="mt-3.5 text-[15px] leading-[1.6] text-ink-700">
                      {activeStrategy.body}
                    </p>
                    <button
                      type="button"
                      onClick={activeStrategy.onClick}
                      className="mt-6 h-10 px-5 bg-brand-600 text-white text-[14px] font-semibold rounded-[2px] hover:bg-brand-700 active:scale-[0.98] transition-all duration-150 cursor-pointer"
                    >
                      {activeStrategy.cta}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:hidden bg-white px-5 sm:px-0 py-6 sm:py-7 border-b border-ink-100">
              <div key={activeStrategy.id} className="hero-card-enter">
                <h2 className="font-display text-[23px] sm:text-[25px] font-semibold leading-[1.2] text-ink-950">
                  {activeStrategy.title}
                </h2>
                <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.6] text-ink-700">
                  {activeStrategy.body}
                </p>
                <button
                  type="button"
                  onClick={activeStrategy.onClick}
                  className="mt-5 h-10 px-5 bg-brand-600 text-white text-[14px] font-semibold rounded-[2px] hover:bg-brand-700 active:scale-[0.98] transition-all duration-150 cursor-pointer"
                >
                  {activeStrategy.cta}
                </button>
              </div>
            </div>

            {/* Centered Carousel Controls matching microsoft.com/en-us */}
            <div className="flex items-center justify-center gap-4 pt-4">
              <button
                type="button"
                onClick={() => setStrategyPaused((p) => !p)}
                className="w-8 h-8 flex items-center justify-center rounded-full text-ink-900 hover:bg-ink-75 transition-colors cursor-pointer"
                aria-label={strategyPaused ? 'Play strategy slideshow' : 'Pause strategy slideshow'}
              >
                {strategyPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() =>
                  setStrategySlide((prev) => (prev - 1 + strategySlides.length) % strategySlides.length)
                }
                className="w-8 h-8 flex items-center justify-center rounded-full text-ink-900 hover:bg-ink-75 transition-colors cursor-pointer"
                aria-label="Previous strategy slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                {strategySlides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Slide ${idx + 1}: ${s.title}`}
                    aria-pressed={idx === strategySlide}
                    onClick={() => setStrategySlide(idx)}
                    className={`w-2.5 h-2.5 rounded-full border border-ink-900 transition-all duration-200 cursor-pointer ${
                      idx === strategySlide ? 'bg-ink-900 scale-110' : 'bg-transparent hover:bg-ink-300'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setStrategySlide((prev) => (prev + 1) % strategySlides.length)}
                className="w-8 h-8 flex items-center justify-center rounded-full text-ink-900 hover:bg-ink-75 transition-colors cursor-pointer"
                aria-label="Next strategy slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Quiet Explore Strip + Right-Aligned "Back to top" button (exact Microsoft bottom chrome) */}
      <section aria-label="Connect and quick actions" className="pb-10 sm:pb-12 pt-3 sm:pt-4">
        <Reveal>
          <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-6">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-[13.5px] sm:text-[14px] text-ink-900">
              <span className="font-medium w-full sm:w-auto">Explore RACKROOT</span>
              <button
                type="button"
                onClick={() => onOpenDrawer({ kind: 'pillar', pillarId: 'infrastructure' })}
                className="inline-flex items-center gap-1.5 text-ink-700 hover:text-brand-600 transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Solutions</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenDrawer({ kind: 'governance' })}
                className="inline-flex items-center gap-1.5 text-ink-700 hover:text-brand-600 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Quality &amp; Security</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenDrawer({ kind: 'contact' })}
                className="inline-flex items-center gap-1.5 text-ink-700 hover:text-brand-600 transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Contact Us</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-4 bg-ink-100 hover:bg-ink-150 text-ink-900 text-[13.5px] font-semibold rounded-[2px] transition-colors cursor-pointer shrink-0"
            >
              <ArrowUp
                className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span>Back to top</span>
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
