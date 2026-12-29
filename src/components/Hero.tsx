import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { ScrollParallax } from './ScrollParallax';
import type { DrawerTopic } from './Navbar';

interface HeroProps {
  onOpenDrawer: (topic: DrawerTopic) => void;
}

interface Slide {
  id: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  primaryLabel: string;
  primaryAction: () => void;
  secondaryLabel: string;
  secondaryAction: () => void;
}

export function Hero({ onOpenDrawer }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const slides: Slide[] = [
    {
      id: 'intelligence',
      imageSrc: '/src/assets/images/hero_rackroot_datacenter_1798535372905.jpg',
      imageAlt:
        'Enterprise data center corridor with matte obsidian server racks and subtle cobalt blue and cyan architectural lighting',
      title: 'Intelligence in Every Connection.',
      description:
        'RACKROOT brings IT infrastructure, cloud platforms, cybersecurity and intelligent IoT together—engineered as one reliable environment built to scale with your organisation.',
      primaryLabel: 'Explore solutions',
      primaryAction: () => onOpenDrawer({ kind: 'pillar', pillarId: 'infrastructure' }),
      secondaryLabel: 'Talk to our team',
      secondaryAction: () => onOpenDrawer({ kind: 'contact' }),
    },
    {
      id: 'cloud',
      imageSrc: '/src/assets/images/hero_rackroot_cloud_1798554450856.jpg',
      imageAlt:
        'Modern cloud engineering operations hall at blue hour with glass server aisles, curved walkway and cobalt blue architectural lighting',
      title: 'Cloud platforms built to scale',
      description:
        'Move workloads with confidence through structured migrations, hybrid connectivity and everyday cloud governance tuned for steady performance and predictable spend.',
      primaryLabel: 'Cloud capabilities',
      primaryAction: () => onOpenDrawer({ kind: 'pillar', pillarId: 'cloud' }),
      secondaryLabel: 'How we deliver',
      secondaryAction: () => onOpenDrawer({ kind: 'delivery' }),
    },
    {
      id: 'cybersecurity',
      imageSrc: '/src/assets/images/hero_rackroot_cybersecurity_1798554452426.jpg',
      imageAlt:
        'Dark glass enterprise cybersecurity operations center with curved monitoring console wall glowing softly in cobalt blue and cyan',
      title: 'Security built in from day one',
      description:
        'We combine practical risk reviews, strong access controls, network segmentation and response readiness so critical systems and data stay protected.',
      primaryLabel: 'Security services',
      primaryAction: () => onOpenDrawer({ kind: 'pillar', pillarId: 'cybersecurity' }),
      secondaryLabel: 'Quality & standards',
      secondaryAction: () => onOpenDrawer({ kind: 'governance' }),
    },
    {
      id: 'iot',
      imageSrc: '/src/assets/images/hero_rackroot_iot_1798554454442.jpg',
      imageAlt:
        'Modern automated smart facility interior at twilight with brushed-aluminum conveyor systems, ceiling sensors and subtle cobalt illumination',
      title: 'Operations, digitally connected',
      description:
        'Connect physical sites, equipment and field sensors to live cloud telemetry—helping teams spot issues early and automate everyday operations.',
      primaryLabel: 'Explore IoT & edge',
      primaryAction: () => onOpenDrawer({ kind: 'pillar', pillarId: 'iot' }),
      secondaryLabel: 'Industries served',
      secondaryAction: () => onOpenDrawer({ kind: 'industries' }),
    },
    {
      id: 'networks',
      imageSrc: '/src/assets/images/hero_rackroot_networks_1798554452400.jpg',
      imageAlt:
        'Enterprise fiber-optic core switching bay with impeccably routed matte-black and cobalt-blue structured cabling and subtle cyan optical reflections',
      title: 'Dependable networks at the core',
      description:
        'Build on structured networks, modern workplaces, dependable servers and backup continuity designed to keep teams connected and productive every day.',
      primaryLabel: 'Infrastructure details',
      primaryAction: () => onOpenDrawer({ kind: 'pillar', pillarId: 'infrastructure' }),
      secondaryLabel: 'See our process',
      secondaryAction: () => onOpenDrawer({ kind: 'delivery' }),
    },
    {
      id: 'partner',
      imageSrc: '/src/assets/images/hero_rackroot_skyline_1798535372183.jpg',
      imageAlt:
        'Modern glass corporate skyline at blue-hour twilight with deep cobalt sky and cyan tower reflections',
      title: 'One unified technology partner',
      description:
        'Engineered in Africa to global standards, uniting design, security and ongoing support under one accountable team instead of disconnected vendors.',
      primaryLabel: 'Start a conversation',
      primaryAction: () => onOpenDrawer({ kind: 'contact' }),
      secondaryLabel: 'About RACKROOT',
      secondaryAction: () => onOpenDrawer({ kind: 'about' }),
    },
  ];

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 7500);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  const current = slides[activeIndex];
  const currentNum = String(activeIndex + 1).padStart(2, '0');
  const totalNum = String(slides.length).padStart(2, '0');

  return (
    <section
      aria-label="Featured highlights"
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
      className="w-full bg-white"
    >
      {/* Full-bleed edge-to-edge hero banner */}
      <div className="relative w-full overflow-hidden bg-gradient-to-br from-ink-950 via-brand-950 to-ink-900">
        <div className="relative w-full h-[220px] sm:h-[360px] lg:h-[520px] xl:h-[560px]">
          <ScrollParallax range={42}>
            {slides.map((slide, idx) =>
              failedImages[slide.id] ? (
                <div
                  key={slide.id}
                  aria-hidden={idx !== activeIndex}
                  className={`absolute inset-0 bg-gradient-to-br from-brand-700 via-brand-600 to-teal-600 transition-opacity duration-700 ${
                    idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />
              ) : (
                <img
                  key={slide.id}
                  src={slide.imageSrc}
                  alt={slide.imageAlt}
                  referrerPolicy="no-referrer"
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  onError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [slide.id]: true,
                    }))
                  }
                  style={{
                    animationPlayState: idx === activeIndex && !paused ? 'running' : 'paused',
                  }}
                  className={`absolute inset-0 w-full h-full object-cover object-center sm:object-right transition-opacity duration-700 ${
                    idx === activeIndex
                      ? 'opacity-100 hero-kenburns'
                      : 'opacity-0 pointer-events-none'
                  }`}
                />
              ),
            )}
          </ScrollParallax>
          <div
            className="absolute inset-0 bg-gradient-to-r from-ink-950/60 via-ink-950/15 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          {/* Subtle slide timer progress bar */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/15 pointer-events-none"
            aria-hidden="true"
          >
            <div
              key={current.id}
              style={{ animationPlayState: paused ? 'paused' : 'running' }}
              className="h-full rackroot-brand-rule hero-progress"
            />
          </div>
        </div>

        {/* Desktop floating crisp white overlay box on the left */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          <div className="h-full max-w-[1600px] mx-auto px-14 flex items-center">
            <div className="pointer-events-auto w-full max-w-[460px] bg-white p-10 fluent-shadow-md">
              <div key={current.id} className="hero-card-enter">
                <h1 className="font-display text-[34px] xl:text-[38px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink-950">
                  {current.title}
                </h1>
                <p className="mt-3.5 text-[15px] leading-[1.55] text-ink-700">
                  {current.description}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={current.primaryAction}
                    className="h-10 px-5 bg-brand-600 text-white text-[14px] font-semibold rounded-[2px] hover:bg-brand-700 active:bg-brand-800 transition-colors duration-150 cursor-pointer whitespace-nowrap"
                  >
                    {current.primaryLabel}
                  </button>

                  <button
                    type="button"
                    onClick={current.secondaryAction}
                    className="cta-arrow inline-flex items-center gap-1 text-[14px] font-semibold text-brand-600 hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
                  >
                    <span>{current.secondaryLabel}</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet stacked text card below image */}
      <div className="lg:hidden bg-white px-5 sm:px-8 py-6 sm:py-7 border-b border-ink-100">
        <div key={current.id} className="hero-card-enter">
          <h1 className="font-display text-[25px] sm:text-[32px] font-semibold leading-[1.18] tracking-[-0.02em] text-ink-950">
            {current.title}
          </h1>
          <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.58] text-ink-700 max-w-[55ch]">
            {current.description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={current.primaryAction}
              className="h-10 px-5 bg-brand-600 text-white text-[14px] font-semibold rounded-[2px] hover:bg-brand-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              {current.primaryLabel}
            </button>
            <button
              type="button"
              onClick={current.secondaryAction}
              className="cta-arrow inline-flex items-center gap-1 text-[14px] font-semibold text-brand-600 hover:underline cursor-pointer whitespace-nowrap"
            >
              <span>{current.secondaryLabel}</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Centered carousel controls bar */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-4 py-3.5 sm:py-4 px-3 sm:px-4 bg-white">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full text-ink-900 hover:bg-ink-75 transition-colors cursor-pointer shrink-0"
          aria-label={paused ? 'Play hero slideshow' : 'Pause hero slideshow'}
        >
          {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        </button>

        <button
          type="button"
          onClick={goPrev}
          className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full text-ink-900 hover:bg-ink-75 transition-colors cursor-pointer shrink-0"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
        </button>

        <div className="flex items-center gap-2 sm:gap-3" role="tablist" aria-label="Choose slide">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Slide ${idx + 1} of ${slides.length}: ${s.title}`}
              onClick={() => setActiveIndex(idx)}
              className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full border border-ink-900 transition-colors cursor-pointer ${
                idx === activeIndex ? 'bg-ink-900' : 'bg-transparent hover:bg-ink-300'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={goNext}
          className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full text-ink-900 hover:bg-ink-75 transition-colors cursor-pointer shrink-0"
          aria-label="Next slide"
        >
          <ChevronRight className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
        </button>

        <span
          aria-live="polite"
          className="ml-0.5 sm:ml-1 text-[11.5px] sm:text-[12px] font-mono text-ink-500 tabular-nums select-none whitespace-nowrap"
        >
          {currentNum} / {totalNum}
        </span>
      </div>
    </section>
  );
}
