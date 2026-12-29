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

export type AppView = 'corporate' | 'design-system';
export type DrawerTopic =
  | { kind: 'pillar'; pillarId: ServicePillar['id'] }
  | { kind: 'about' }
  | { kind: 'industries' }
  | { kind: 'delivery'; initialStage?: number }
  | { kind: 'governance' }
  | { kind: 'strategy'; tab?: 'growth' | 'innovation' | 'partnerships' }
  | { kind: 'contact'; topic?: string };

interface NavbarProps {
  activeView: AppView;
  onNavigateView: (view: AppView) => void;
  onOpenDrawer: (topic: DrawerTopic) => void;
}

interface SearchResult {
  title: string;
  category: string;
  description: string;
  action: () => void;
}

export function Navbar({ activeView, onNavigateView, onOpenDrawer }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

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

  const navItems: { label: string; active?: boolean; onClick: () => void }[] = [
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
      label: 'About',
      onClick: () => onOpenDrawer({ kind: 'about' }),
    },
    {
      label: 'Design System',
      active: activeView === 'design-system',
      onClick: () => onNavigateView('design-system'),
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
        category: 'Industry Sector',
        description: ind.focus,
        action: () => onOpenDrawer({ kind: 'industries' }),
      });
    });
    DELIVERY_STAGES.forEach((st, idx) => {
      items.push({
        title: `${st.step}. ${st.title}`,
        category: 'Delivery Process',
        description: st.summary,
        action: () => onOpenDrawer({ kind: 'delivery', initialStage: idx }),
      });
    });
    INNOVATION_AREAS.forEach((area) => {
      items.push({
        title: area.title,
        category: 'Innovation & R&D',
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
    <header className="sticky top-0 z-50 w-full bg-white border-b border-ink-150">
      <div className="h-[2px] w-full rackroot-brand-rule" aria-hidden="true" />

      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-14">
        {searchOpen ? (
          /* Microsoft.com-style inline expanding header search bar */
          <div className="flex items-center gap-3 h-[54px] relative">
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setQuery('');
              }}
              className="flex items-center gap-2 shrink-0 pr-3 cursor-pointer"
              aria-label="RACKROOT Home"
            >
              <BrandMark size={22} />
              <span className="hidden sm:inline font-display text-[15px] font-bold tracking-[0.06em] text-ink-950">
                RACKROOT
              </span>
            </button>

            <div className="flex-1 flex items-center h-9 border border-ink-900 bg-white px-3">
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search solutions, capabilities, industries, delivery stages..."
                className="w-full text-[13px] text-ink-900 placeholder:text-ink-500 bg-transparent focus:outline-none"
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
              className="h-9 px-4 text-[13px] text-ink-700 border border-ink-200 hover:bg-ink-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cancel
            </button>

            {/* Search Results Dropdown */}
            <div className="absolute left-0 right-0 top-[54px] bg-white border border-ink-150 fluent-shadow-md z-50 max-h-[380px] overflow-y-auto">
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
          /* Microsoft.com-style 54px crisp navigation row */
          <div className="flex items-center justify-between gap-4 h-[54px]">
            {/* Left Zone: Brand + Primary Links (Microsoft layout) */}
            <div className="flex items-center gap-7 min-w-0">
              {/* Mobile hamburger */}
              <button
                type="button"
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 text-ink-900 hover:bg-ink-50 cursor-pointer shrink-0"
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
                  onNavigateView('corporate');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-offset-4"
                aria-label="RACKROOT Home"
              >
                <BrandMark size={22} />
                <span className="font-display text-[16px] font-bold tracking-[0.06em] text-ink-950">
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
                    className={`relative py-1 text-[13px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                      item.active
                        ? 'text-ink-950 font-medium'
                        : 'text-ink-700 hover:text-ink-950'
                    } after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-[2px] after:h-[2px] ${
                      item.active
                        ? 'after:bg-ink-950'
                        : 'after:bg-transparent hover:after:bg-ink-950'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Right Zone: Search + Contact */}
            <div className="flex items-center gap-4 sm:gap-5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setSearchOpen(true);
                }}
                className="inline-flex items-center gap-1.5 text-[13px] text-ink-700 hover:text-ink-950 cursor-pointer py-1 whitespace-nowrap shrink-0"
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
                className="h-8 px-3.5 text-[13px] font-medium bg-brand-600 text-white hover:bg-brand-700 transition-colors duration-150 rounded-[2px] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Contact Us
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-ink-150 bg-ink-50">
          <nav className="flex flex-col divide-y divide-ink-150" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  item.onClick();
                }}
                className={`w-full text-left px-6 py-4 text-[15px] cursor-pointer ${
                  item.active
                    ? 'text-brand-600 font-semibold bg-white'
                    : 'text-ink-900 hover:bg-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDrawer({ kind: 'strategy', tab: 'growth' });
              }}
              className="w-full text-left px-6 py-4 text-[15px] text-ink-900 hover:bg-white cursor-pointer"
            >
              Africa-Wide Strategy
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDrawer({ kind: 'governance' });
              }}
              className="w-full text-left px-6 py-4 text-[15px] text-ink-900 hover:bg-white cursor-pointer"
            >
              Quality &amp; Governance
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
