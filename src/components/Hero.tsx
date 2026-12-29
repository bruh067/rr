import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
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
  secondaryLabel?: string;
  secondaryAction?: () => void;
}

export function Hero({ onOpenDrawer }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const slides: Slide[] = [
    {
      id: 'intelligence',
      imageSrc: '/src/assets/images/hero_rackroot_datacenter_1798535372905.jpg',
      imageAlt:
        'Enterprise data center corridor with matte obsidian server racks and subtle cobalt blue and cyan architectural lighting',
      title: 'Intelligence in Every Connection.',
      description:
        'RACKROOT designs IT infrastructure, cloud platforms, cybersecurity and intelligent IoT systems built to work together as one dependable environment.',
      primaryLabel: 'Explore solutions',
      primaryAction: () => onOpenDrawer({ kind: 'pillar', pillarId: 'infrastructure' }),
      secondaryLabel: 'Talk to our team',
      secondaryAction: () => onOpenDrawer({ kind: 'contact' }),
    },
    {
      id: 'partner',
      imageSrc: '/src/assets/images/hero_rackroot_skyline_1798535372183.jpg',
      imageAlt:
        'Modern glass corporate skyline at blue-hour twilight with deep cobalt sky and cyan tower reflections',
      title: 'One unified technology partner',
      description:
        'Engineered with an Africa-wide outlook and global standards. Security by design, practical innovation and long-term accountability across every engagement.',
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
    }, 7000);
    return () => window.clearInterval(id);
  }, [paused, slides.length]);

  const current = slides[activeIndex];

  return (
    <section aria-label="Featured highlights" className="w-full bg-white">
      {/* Full-bleed edge-to-edge hero banner */}
      <div className="relative w-full overflow-hidden bg-gradient-to-br from-ink-950 via-brand-950 to-ink-900">
        <div className="relative w-full h-[260px] sm:h-[360px] lg:h-[520px] xl:h-[560px]">
          {slides.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.imageSrc}
              alt={slide.imageAlt}
              referrerPolicy="no-referrer"
              loading={idx === 0 ? 'eager' : 'lazy'}
              className={`absolute inset-0 w-full h-full object-cover object-right transition-opacity duration-500 ${
                idx === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            />
          ))}
          <div
            className="absolute inset-0 bg-gradient-to-r from-ink-950/55 via-ink-950/15 to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </div>

        {/* Desktop floating crisp white overlay box on the left */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          <div className="h-full max-w-[1600px] mx-auto px-14 flex items-center">
            <div className="pointer-events-auto w-full max-w-[460px] bg-white p-11 fluent-shadow-md">
              <h1 className="font-display text-[36px] xl:text-[40px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink-950">
                {current.title}
              </h1>
              <p className="mt-4 text-[15px] leading-[1.6] text-ink-700">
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

                {current.secondaryAction && (
                  <button
                    type="button"
                    onClick={current.secondaryAction}
                    className="inline-flex items-center gap-1 text-[14px] font-semibold text-brand-600 hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
                  >
                    <span>{current.secondaryLabel}</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet stacked text card below image */}
      <div className="lg:hidden bg-white px-6 py-8 border-b border-ink-100">
        <h1 className="font-display text-[28px] sm:text-[32px] font-semibold leading-[1.18] tracking-[-0.02em] text-ink-950">
          {current.title}
        </h1>
        <p className="mt-3 text-[15px] leading-[1.6] text-ink-700 max-w-[60ch]">
          {current.description}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={current.primaryAction}
            className="h-10 px-5 bg-brand-600 text-white text-[14px] font-semibold rounded-[2px] hover:bg-brand-700 transition-colors cursor-pointer"
          >
            {current.primaryLabel}
          </button>
          {current.secondaryAction && (
            <button
              type="button"
              onClick={current.secondaryAction}
              className="inline-flex items-center gap-1 text-[14px] font-semibold text-brand-600 hover:underline cursor-pointer"
            >
              <span>{current.secondaryLabel}</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Centered carousel controls bar */}
      <div className="flex items-center justify-center gap-4 py-4 bg-white">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="w-8 h-8 flex items-center justify-center rounded-full text-ink-900 hover:bg-ink-75 transition-colors cursor-pointer"
          aria-label={paused ? 'Play hero slideshow' : 'Pause hero slideshow'}
        >
          {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        </button>

        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)}
          className="w-8 h-8 flex items-center justify-center rounded-full text-ink-900 hover:bg-ink-75 transition-colors cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3" role="tablist" aria-label="Choose slide">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Slide ${idx + 1}: ${s.title}`}
              onClick={() => setActiveIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full border border-ink-900 transition-colors cursor-pointer ${
                idx === activeIndex ? 'bg-ink-900' : 'bg-transparent hover:bg-ink-300'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
          className="w-8 h-8 flex items-center justify-center rounded-full text-ink-900 hover:bg-ink-75 transition-colors cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
