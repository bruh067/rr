import { useEffect, useState } from 'react';
import {
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Cpu,
  FileText,
  Layers,
  Mail,
  Network,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { CardArtwork, SpotlightBannerVisual } from './MicrosoftArtwork';
import { PDF_PROFILE_URL, SERVICE_PILLARS, type ServicePillar } from '../data/rackroot';
import type { AppView, DrawerTopic } from './Navbar';

interface MicrosoftHomeProps {
  onOpenDrawer: (topic: DrawerTopic) => void;
  onNavigateView: (view: AppView) => void;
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

const QUICK_LINKS: {
  id: ServicePillar['id'];
  label: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'infrastructure',
    label: 'IT & digital infrastructure',
    icon: <Network className="w-9 h-9 text-ink-900" strokeWidth={1.5} aria-hidden="true" />,
  },
  {
    id: 'cloud',
    label: 'Cloud & platform engineering',
    icon: <Cloud className="w-9 h-9 text-ink-900" strokeWidth={1.5} aria-hidden="true" />,
  },
  {
    id: 'cybersecurity',
    label: 'Cybersecurity & digital trust',
    icon: <ShieldCheck className="w-9 h-9 text-ink-900" strokeWidth={1.5} aria-hidden="true" />,
  },
  {
    id: 'iot',
    label: 'IoT & intelligent systems',
    icon: <Cpu className="w-9 h-9 text-ink-900" strokeWidth={1.5} aria-hidden="true" />,
  },
];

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
    copy: 'Least-privilege access, documented design reviews and strict transparency—publishing only verified, authorised claims.',
    cta: 'Read standards',
    topic: { kind: 'governance' },
  },
  {
    kind: 'partnerships',
    title: 'Strategic partnerships',
    copy: 'Combining internal engineering with technology alliances, implementation firms, infrastructure providers and academic researchers.',
    cta: 'Partner with us',
    topic: { kind: 'strategy', tab: 'partnerships' },
  },
];

export function MicrosoftHome({ onOpenDrawer, onNavigateView }: MicrosoftHomeProps) {
  const [strategySlide, setStrategySlide] = useState(0);
  const [strategyPaused, setStrategyPaused] = useState(false);

  const strategySlides = [
    {
      id: 'africa',
      variant: 'africa' as const,
      title: 'Africa-wide growth strategy',
      body: 'Capability-led expansion rooted in Kenya—scaling through East Africa, priority continental markets and selected international engagements.',
      cta: 'Explore growth strategy',
      onClick: () => onOpenDrawer({ kind: 'strategy', tab: 'growth' }),
    },
    {
      id: 'innovation',
      variant: 'innovation' as const,
      title: 'Innovation, research & product development',
      body: 'Exploring cybersecurity tools, IoT platforms, cloud-native software, intelligent systems and applied research guided by validated customer needs.',
      cta: 'Explore R&D areas',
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
      {/* 1. Centered 4-icon quick-link row — exact microsoft.com/en-us rhythm */}
      <section aria-label="Quick links to service pillars" className="py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 text-center">
            {QUICK_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenDrawer({ kind: 'pillar', pillarId: item.id })}
                className="group flex flex-col items-center gap-3 cursor-pointer focus-visible:outline-offset-4"
              >
                <div className="transition-transform duration-150 group-hover:-translate-y-0.5">
                  {item.icon}
                </div>
                <span className="text-[14px] font-semibold text-brand-600 underline decoration-brand-600/70 underline-offset-4 group-hover:text-brand-800 group-hover:decoration-brand-800 leading-snug max-w-[20ch]">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. First 4-Column Card Grid — Service Pillars */}
      <section aria-label="Core service pillars" className="pb-16 lg:pb-20">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {SERVICE_PILLARS.map((pillar) => {
              const meta = PILLAR_CARD_COPY[pillar.id];
              return (
                <article
                  key={pillar.id}
                  className="bg-white fluent-shadow-sm flex flex-col h-full overflow-hidden transition-shadow duration-200 hover:fluent-shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => onOpenDrawer({ kind: 'pillar', pillarId: pillar.id })}
                    className="block w-full aspect-[16/9] overflow-hidden cursor-pointer shrink-0"
                    aria-label={meta.headline}
                  >
                    <CardArtwork kind={pillar.id} />
                  </button>
                  <div className="p-6 flex flex-col flex-1">
                    <h2 className="font-display text-[22px] font-semibold leading-[1.25] tracking-[-0.015em] text-ink-950">
                      {meta.headline}
                    </h2>
                    <p className="mt-3 text-[14.5px] leading-[1.55] text-ink-700 flex-1">
                      {meta.copy}
                    </p>
                    <div className="mt-6 pt-1">
                      <button
                        type="button"
                        onClick={() => onOpenDrawer({ kind: 'pillar', pillarId: pillar.id })}
                        className="h-10 px-4 bg-brand-600 text-white text-[14px] font-semibold rounded-[2px] hover:bg-brand-700 active:bg-brand-800 transition-colors cursor-pointer"
                      >
                        {meta.cta}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Mid-Page Full-Width Highlight Banner — "Built around one connected system" */}
      <section aria-label="About RACKROOT highlight" className="pb-16 lg:pb-20">
        <div className="max-w-[1600px] mx-auto px-0 sm:px-8 lg:px-14">
          <div className="relative w-full overflow-hidden bg-ink-950">
            <div className="w-full h-[240px] sm:h-[320px] lg:h-[460px]">
              <SpotlightBannerVisual variant="connected" />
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
                    className="h-10 px-5 bg-brand-600 text-white text-[14px] font-semibold rounded-[2px] hover:bg-brand-700 transition-colors cursor-pointer"
                  >
                    About RACKROOT
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenDrawer({ kind: 'governance' })}
                    className="inline-flex items-center gap-1 text-[14px] font-semibold text-brand-600 hover:underline underline-offset-4 cursor-pointer"
                  >
                    <span>Our standards</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:hidden bg-white px-6 py-7 border-b border-ink-100">
            <h2 className="font-display text-[26px] font-semibold leading-[1.2] text-ink-950">
              Built around one connected system
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-700">
              Infrastructure, applications, data, devices and people cannot be treated as isolated
              concerns. RACKROOT unites them under a single accountable partner.
            </p>
            <button
              type="button"
              onClick={() => onOpenDrawer({ kind: 'about' })}
              className="mt-5 h-10 px-5 bg-brand-600 text-white text-[14px] font-semibold rounded-[2px] hover:bg-brand-700 transition-colors cursor-pointer"
            >
              About RACKROOT
            </button>
          </div>
        </div>
      </section>

      {/* 4. "For organisations" Heading + Second 4-Column Card Grid */}
      <section aria-label="For organisations" className="pb-16 lg:pb-20">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14">
          <h2 className="font-display text-[28px] lg:text-[32px] font-semibold tracking-[-0.02em] text-ink-950 mb-6">
            For organisations
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {ORG_CARDS.map((card) => (
              <article
                key={card.kind}
                className="bg-white fluent-shadow-sm flex flex-col h-full overflow-hidden transition-shadow duration-200 hover:fluent-shadow-md"
              >
                <button
                  type="button"
                  onClick={() => onOpenDrawer(card.topic)}
                  className="block w-full aspect-[16/9] overflow-hidden cursor-pointer shrink-0"
                  aria-label={card.title}
                >
                  <CardArtwork kind={card.kind} />
                </button>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-display text-[21px] font-semibold leading-[1.25] tracking-[-0.015em] text-ink-950">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.55] text-ink-700 flex-1">
                    {card.copy}
                  </p>
                  <div className="mt-6 pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenDrawer(card.topic)}
                      className="h-10 px-4 bg-brand-600 text-white text-[14px] font-semibold rounded-[2px] hover:bg-brand-700 transition-colors cursor-pointer"
                    >
                      {card.cta}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Bottom Secondary Full-Width Spotlight Carousel — Strategy & Innovation */}
      <section aria-label="Growth strategy and innovation" className="pb-12">
        <div className="max-w-[1600px] mx-auto px-0 sm:px-8 lg:px-14">
          <div className="relative w-full overflow-hidden bg-ink-950">
            <div className="w-full h-[240px] sm:h-[320px] lg:h-[440px]">
              <SpotlightBannerVisual variant={activeStrategy.variant} />
            </div>

            <div className="hidden lg:flex absolute inset-0 items-center px-16 pointer-events-none">
              <div className="pointer-events-auto max-w-[440px] bg-white p-10 fluent-shadow-md">
                <h2 className="font-display text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink-950">
                  {activeStrategy.title}
                </h2>
                <p className="mt-3.5 text-[15px] leading-[1.6] text-ink-700">
                  {activeStrategy.body}
                </p>
                <button
                  type="button"
                  onClick={activeStrategy.onClick}
                  className="mt-6 h-10 px-5 bg-brand-600 text-white text-[14px] font-semibold rounded-[2px] hover:bg-brand-700 transition-colors cursor-pointer"
                >
                  {activeStrategy.cta}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:hidden bg-white px-6 py-7 border-b border-ink-100">
            <h2 className="font-display text-[25px] font-semibold leading-[1.2] text-ink-950">
              {activeStrategy.title}
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-ink-700">
              {activeStrategy.body}
            </p>
            <button
              type="button"
              onClick={activeStrategy.onClick}
              className="mt-5 h-10 px-5 bg-brand-600 text-white text-[14px] font-semibold rounded-[2px] hover:bg-brand-700 transition-colors cursor-pointer"
            >
              {activeStrategy.cta}
            </button>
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
                  className={`w-2.5 h-2.5 rounded-full border border-ink-900 transition-colors cursor-pointer ${
                    idx === strategySlide ? 'bg-ink-900' : 'bg-transparent hover:bg-ink-300'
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
        </div>
      </section>

      {/* 6. Quiet Explore Strip + Right-Aligned "Back to top" button (exact Microsoft bottom chrome) */}
      <section aria-label="Connect and quick actions" className="pb-12 pt-4">
        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-5 text-[14px] text-ink-900">
            <span className="font-medium">Explore RACKROOT</span>
            <a
              href={PDF_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink-700 hover:text-brand-600 transition-colors"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Company Profile PDF</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigateView('design-system')}
              className="inline-flex items-center gap-1.5 text-ink-700 hover:text-brand-600 transition-colors cursor-pointer"
            >
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>Fluent Design System</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenDrawer({ kind: 'contact' })}
              className="inline-flex items-center gap-1.5 text-ink-700 hover:text-brand-600 transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Contact Enquiries</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 h-10 px-4 bg-ink-100 hover:bg-ink-150 text-ink-900 text-[13.5px] font-semibold rounded-[2px] transition-colors cursor-pointer shrink-0"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </section>
    </div>
  );
}
