import { Globe } from 'lucide-react';
import { PDF_PROFILE_URL } from '../data/rackroot';
import type { AppView, DrawerTopic } from './Navbar';

interface FooterProps {
  onNavigateView: (view: AppView) => void;
  onOpenDrawer: (topic: DrawerTopic) => void;
}

export function Footer({ onNavigateView, onOpenDrawer }: FooterProps) {
  const columns: {
    heading: string;
    links: { label: string; onClick?: () => void; href?: string }[];
  }[] = [
    {
      heading: 'What’s inside',
      links: [
        {
          label: 'IT & Digital Infrastructure',
          onClick: () => onOpenDrawer({ kind: 'pillar', pillarId: 'infrastructure' }),
        },
        {
          label: 'Cloud & Platform Engineering',
          onClick: () => onOpenDrawer({ kind: 'pillar', pillarId: 'cloud' }),
        },
        {
          label: 'Cybersecurity & Digital Trust',
          onClick: () => onOpenDrawer({ kind: 'pillar', pillarId: 'cybersecurity' }),
        },
        {
          label: 'IoT & Intelligent Systems',
          onClick: () => onOpenDrawer({ kind: 'pillar', pillarId: 'iot' }),
        },
      ],
    },
    {
      heading: 'Organisation',
      links: [
        { label: 'About RACKROOT', onClick: () => onOpenDrawer({ kind: 'about' }) },
        { label: 'Vision, Mission & Values', onClick: () => onOpenDrawer({ kind: 'about' }) },
        { label: 'Company at a Glance', onClick: () => onOpenDrawer({ kind: 'about' }) },
        { label: 'Why RACKROOT', onClick: () => onOpenDrawer({ kind: 'about' }) },
      ],
    },
    {
      heading: 'Industries',
      links: [
        { label: 'Financial services & fintech', onClick: () => onOpenDrawer({ kind: 'industries' }) },
        { label: 'Healthcare & life sciences', onClick: () => onOpenDrawer({ kind: 'industries' }) },
        { label: 'Manufacturing & industry', onClick: () => onOpenDrawer({ kind: 'industries' }) },
        { label: 'Government & education', onClick: () => onOpenDrawer({ kind: 'industries' }) },
      ],
    },
    {
      heading: 'Delivery',
      links: [
        { label: 'Seven-stage framework', onClick: () => onOpenDrawer({ kind: 'delivery' }) },
        {
          label: 'Technical capabilities',
          onClick: () => onOpenDrawer({ kind: 'pillar', pillarId: 'cloud' }),
        },
        { label: 'Partner ecosystem', onClick: () => onOpenDrawer({ kind: 'industries' }) },
        { label: 'Quality & governance', onClick: () => onOpenDrawer({ kind: 'governance' }) },
      ],
    },
    {
      heading: 'Strategy',
      links: [
        {
          label: 'Africa-wide growth',
          onClick: () => onOpenDrawer({ kind: 'strategy', tab: 'growth' }),
        },
        {
          label: 'Innovation & R&D',
          onClick: () => onOpenDrawer({ kind: 'strategy', tab: 'innovation' }),
        },
        {
          label: 'Strategic partnerships',
          onClick: () => onOpenDrawer({ kind: 'strategy', tab: 'partnerships' }),
        },
        { label: 'Case study standard', onClick: () => onOpenDrawer({ kind: 'governance' }) },
      ],
    },
    {
      heading: 'Resources',
      links: [
        { label: 'Company Profile PDF', href: PDF_PROFILE_URL },
        { label: 'Fluent Design System', onClick: () => onNavigateView('design-system') },
        { label: 'Contact RACKROOT', onClick: () => onOpenDrawer({ kind: 'contact' }) },
        { label: 'Responsible technology', onClick: () => onOpenDrawer({ kind: 'governance' }) },
      ],
    },
  ];

  return (
    <footer className="bg-ink-75 text-ink-600">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 pt-10 pb-6">
        {/* Exact Microsoft 6-column mega-footer */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-10 pb-10">
          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-[14px] font-semibold text-ink-700 mb-3.5">
                {col.heading}
              </h3>
              <ul className="space-y-2.5 text-[11.5px] leading-snug">
                {col.links.map((lnk) => (
                  <li key={lnk.label}>
                    {lnk.href ? (
                      <a
                        href={lnk.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink-600 hover:text-ink-950 hover:underline underline-offset-2 transition-colors"
                      >
                        {lnk.label}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={lnk.onClick}
                        className="text-left text-ink-600 hover:text-ink-950 hover:underline underline-offset-2 transition-colors cursor-pointer"
                      >
                        {lnk.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Exact Microsoft bottom locale + legal utility bar */}
        <div className="pt-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[11.5px] text-ink-600">
          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-2 text-ink-700">
              <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>English (Kenya · Africa · Global)</span>
            </span>
            <button
              type="button"
              onClick={() => onOpenDrawer({ kind: 'governance' })}
              className="hover:text-ink-950 hover:underline cursor-pointer"
            >
              Privacy &amp; Data Protection
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => onOpenDrawer({ kind: 'contact' })}
              className="hover:text-ink-950 hover:underline cursor-pointer"
            >
              Contact RACKROOT
            </button>
            <button
              type="button"
              onClick={() => onOpenDrawer({ kind: 'governance' })}
              className="hover:text-ink-950 hover:underline cursor-pointer"
            >
              Transparency notice
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('design-system')}
              className="hover:text-ink-950 hover:underline cursor-pointer"
            >
              Design System
            </button>
            <span className="text-ink-600">© RACKROOT {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
