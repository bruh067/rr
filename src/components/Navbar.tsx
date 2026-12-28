import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark, Container, FluentButton } from '../design-system/components';

export type AppView = 'corporate' | 'design-system';

interface NavbarProps {
  activeView: AppView;
  onNavigateView: (view: AppView, sectionId?: string) => void;
}

const NAV_LINKS: { label: string; href: string; view: AppView; sectionId?: string }[] = [
  { label: 'About', href: '#about', view: 'corporate', sectionId: 'about' },
  { label: 'Solutions', href: '#solutions', view: 'corporate', sectionId: 'solutions' },
  { label: 'Industries', href: '#industries', view: 'corporate', sectionId: 'industries' },
  { label: 'Delivery', href: '#delivery', view: 'corporate', sectionId: 'delivery' },
  { label: 'Design System', href: '#design-system', view: 'design-system' },
];

export function Navbar({ activeView, onNavigateView }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    view: AppView,
    sectionId?: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigateView(view, sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-ink-150 fluent-shadow-xs'
          : 'bg-white border-b border-ink-100'
      }`}
    >
      {/* Signature 2px brand cobalt-to-cyan rail echoing the PDF cover header */}
      <div className="h-[3px] w-full rackroot-brand-rule" aria-hidden="true" />

      <Container>
        <div className="flex items-center justify-between gap-8 h-16">
          {/* Zone 1: Brand lockup — single line, clean mark + wordmark */}
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, 'corporate', 'top')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-offset-4"
            aria-label="RACKROOT Home"
          >
            <BrandMark size={26} />
            <span className="font-display text-[17px] font-bold tracking-[0.06em] text-ink-950">
              RACKROOT
            </span>
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.view === 'design-system' && activeView === 'design-system';
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.view, item.sectionId)}
                  className={`group relative py-5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-brand-600'
                      : 'text-ink-600 hover:text-ink-950'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity duration-150 ${
                      isActive
                        ? 'opacity-100 bg-brand-600'
                        : 'opacity-0 bg-ink-900 group-hover:opacity-100'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary corporate action + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <FluentButton
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => {
                setMobileOpen(false);
                onNavigateView('corporate', 'contact');
              }}
            >
              Contact Us
            </FluentButton>

            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[4px] border border-ink-150 text-ink-700 hover:bg-ink-50 hover:text-ink-950 transition-colors"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Sheet */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="lg:hidden border-t border-ink-100 bg-white fluent-shadow-md"
        >
          <Container className="py-4">
            <nav className="flex flex-col divide-y divide-ink-100" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.view === 'design-system' && activeView === 'design-system';
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.view, item.sectionId)}
                    className={`py-3.5 text-[15px] font-medium flex items-center justify-between ${
                      isActive ? 'text-brand-600' : 'text-ink-800 hover:text-brand-600'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
              <div className="pt-4 pb-1">
                <FluentButton
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigateView('corporate', 'contact');
                  }}
                >
                  Contact Us
                </FluentButton>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
