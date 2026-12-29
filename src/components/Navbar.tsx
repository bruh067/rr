import { useState, useMemo, useEffect, useRef } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { BrandMark } from '../design-system/components';
import {
  DELIVERY_STAGES,
  INDUSTRIES,
  INNOVATION_AREAS,
  SERVICE_PILLARS,
  type ServicePillar,
} from '../data/rackroot';

export type DrawerTopic =
  | { kind: 'pillar'; pillarId: ServicePillar['id'] }
  | { kind: 'about' }
  | { kind: 'industries' }
  | { kind: 'delivery'; initialStage?: number }
  | { kind: 'governance' }
  | { kind: 'strategy'; tab?: 'growth' | 'innovation' | 'partnerships' }
  | { kind: 'contact'; topic?: string };

interface NavbarProps {
  onOpenDrawer: (topic: DrawerTopic) => void;
}

interface SearchResult {
  title: string;
  category: string;
  description: string;
  action: () => void;
}

export function Navbar({ onOpenDrawer }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      const y = window.scrollY;
      const pct = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0;
      setScrollProgress(pct);
      setScrolled(y > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
        setQuery('');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen]);

  const navItems: { label: string; onClick: () => void }[] = [
    {
      label: 'Solutions',
      onClick: () => onOpenDrawer({ kind: 'pillar', pillarId: 'infrastructure' }),
    },
    {
      label: 'Industries',
      onClick: () => onOpenDrawer({ kind: 'industries' }),
    },
    {
      label: 'Delivery',
      onClick: () => onOpenDrawer({ kind: 'delivery' }),
    },
    {
      label: 'Partnerships',
      onClick: () => onOpenDrawer({ kind: 'strategy', tab: 'partnerships' }),
    },
    {
      label: 'About',
      onClick: () => onOpenDrawer({ kind: 'about' }),
    },
  ];

  const searchIndex = useMemo<SearchResult[]>(() => {
    const items: SearchResult[] = [];
    SERVICE_PILLARS.forEach((p) => {
      items.push({
        title: p.title,
        category: 'Service Pillar',
        description: p.summary,
        action: () => onOpenDrawer({ kind: 'pillar', pillarId: p.id }),
      });
      p.capabilities.forEach((c) => {
        items.push({
          title: c.title,
          category: p.shortTitle,
          description: c.detail,
          action: () => onOpenDrawer({ kind: 'pillar', pillarId: p.id }),
        });
      });
    });
    INDUSTRIES.forEach((ind) => {
      items.push({
        title: ind.name,
        category: 'Industry',
        description: ind.focus,
        action: () => onOpenDrawer({ kind: 'industries' }),
      });
    });
    DELIVERY_STAGES.forEach((st, idx) => {
      items.push({
        title: `${st.step}. ${st.title}`,
        category: 'How We Work',
        description: st.summary,
        action: () => onOpenDrawer({ kind: 'delivery', initialStage: idx }),
      });
    });
    INNOVATION_AREAS.forEach((area) => {
      items.push({
        title: area.title,
        category: 'Innovation',
        description: area.detail,
        action: () => onOpenDrawer({ kind: 'strategy', tab: 'innovation' }),
      });
    });
    return items;
  }, [onOpenDrawer]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchIndex.slice(0, 5);
    return searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query, searchIndex]);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ease-out ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-ink-150/80 shadow-[0_6px_22px_rgba(11,18,25,0.07)]'
          : 'bg-white border-ink-150'
      }`}
    >
      <div className="relative h-[2px] w-full bg-brand-100/70 overflow-hidden" aria-hidden="true">
        <div
          style={{ transform: `scaleX(${Math.max(0.08, scrollProgress)})` }}
          className="h-full w-full origin-left rackroot-brand-rule transition-transform duration-150 ease-out"
        />
      </div>

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-14">
        {searchOpen ? (
          <div className="flex items-center gap-2 sm:gap-3 h-[54px] relative">
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setQuery('');
              }}
              className="hidden sm:flex items-center gap-2 shrink-0 pr-3 cursor-pointer"
              aria-label="RACKROOT Home"
            >
              <BrandMark size={22} />
              <span className="font-display text-[15px] font-bold tracking-[0.06em] text-ink-950">
                RACKROOT
              </span>
            </button>

            <div className="flex-1 min-w-0 flex items-center h-9 border border-ink-900 bg-white px-2.5 sm:px-3">
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search solutions, industries..."
                className="w-full text-[16px] sm:text-[13px] text-ink-900 placeholder:text-ink-500 bg-transparent focus:outline-none"
                aria-label="Search RACKROOT"
              />
              <Search className="w-4 h-4 text-ink-700 shrink-0 ml-2" aria-hidden="true" />
            </div>

            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setQuery('');
              }}
              className="h-9 px-3 sm:px-4 text-[13px] text-ink-700 border border-ink-200 hover:bg-ink-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cancel
            </button>

            <div className="nav-slide-down absolute left-0 right-0 top-[54px] bg-white border border-ink-150 fluent-shadow-md z-50 max-h-[65dvh] sm:max-h-[380px] overflow-y-auto overscroll-contain">
              {results.length === 0 ? (
                <div className="px-5 py-6 text-[13px] text-ink-500">
                  No matching items found for “{query}”.
                </div>
              ) : (
                <div className="divide-y divide-ink-100">
                  {results.map((r, i) => (
                    <button
                      key={`${r.category}-${r.title}-${i}`}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setQuery('');
                        r.action();
                      }}
                      className="w-full text-left px-5 py-3.5 hover:bg-ink-50 transition-colors cursor-pointer flex flex-col gap-0.5"
                    >
                      <div className="flex items-center gap-2 text-[12px] text-ink-500">
                        <span className="text-brand-600 font-medium">{r.category}</span>
                      </div>
                      <div className="text-[14px] font-semibold text-ink-900">{r.title}</div>
                      <div className="text-[12.5px] text-ink-600 line-clamp-1">{r.description}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2 sm:gap-4 h-[54px]">
            <div className="flex items-center gap-2 sm:gap-4 lg:gap-7 min-w-0">
              <button
                type="button"
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 -ml-1.5 text-ink-900 hover:bg-ink-50 active:bg-ink-100 rounded-[4px] cursor-pointer shrink-0"
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                onClick={() => setMobileOpen((prev) => !prev)}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-offset-4"
                aria-label="RACKROOT Home"
              >
                <BrandMark size={22} />
                <span className="font-display text-[15px] sm:text-[16px] font-bold tracking-[0.06em] text-ink-950">
                  RACKROOT
                </span>
              </button>

              <nav
                className="hidden lg:flex items-center gap-5"
                aria-label="Primary navigation"
              >
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.onClick}
                    className="relative py-1 text-[13px] text-ink-700 hover:text-ink-950 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-[2px] after:h-[2px] after:bg-brand-600 after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-200 after:ease-out"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setSearchOpen(true);
                }}
                className="inline-flex items-center justify-center gap-1.5 w-8 h-8 xl:w-auto xl:h-auto text-[13px] text-ink-700 hover:text-ink-950 cursor-pointer py-1 whitespace-nowrap shrink-0"
                aria-label="Search RACKROOT"
              >
                <span className="hidden xl:inline">Search</span>
                <Search className="w-[15px] h-[15px]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDrawer({ kind: 'contact' });
                }}
                className="h-8 px-2.5 sm:px-3.5 text-[12.5px] sm:text-[13px] font-medium bg-brand-600 text-white hover:bg-brand-700 transition-colors duration-150 rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Contact Us
              </button>
            </div>
          </div>
        )}
      </div>

      {mobileOpen && (
        <div className="nav-slide-down lg:hidden border-t border-ink-150 bg-ink-50 max-h-[calc(100dvh-56px)] overflow-y-auto overscroll-contain">
          <nav className="flex flex-col divide-y divide-ink-150" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  item.onClick();
                }}
                className="w-full text-left px-5 sm:px-6 py-4 text-[15px] font-medium text-ink-900 hover:bg-white active:bg-ink-100 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDrawer({ kind: 'governance' });
              }}
              className="w-full text-left px-5 sm:px-6 py-4 text-[15px] font-medium text-ink-900 hover:bg-white active:bg-ink-100 transition-colors cursor-pointer"
            >
              Quality &amp; Security
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
