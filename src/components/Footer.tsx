import { Globe } from 'lucide-react';
import { Reveal } from './Reveal';
import type { DrawerTopic } from './Navbar';

interface FooterProps {
  onOpenDrawer: (topic: DrawerTopic) => void;
  onOpenCookiePreferences: () => void;
}

export function Footer({ onOpenDrawer, onOpenCookiePreferences }: FooterProps) {
  const columns: {
    heading: string;
    links: { label: string; onClick: () => void }[];
  }[] = [
    {
      heading: 'Solutions',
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
      heading: 'Company',
      links: [
        { label: 'About RACKROOT', onClick: () => onOpenDrawer({ kind: 'about' }) },
        { label: 'Vision & Values', onClick: () => onOpenDrawer({ kind: 'about' }) },
        { label: 'Who We Are', onClick: () => onOpenDrawer({ kind: 'about' }) },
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
        { label: 'How we work', onClick: () => onOpenDrawer({ kind: 'delivery' }) },
        {
          label: 'Technical capabilities',
          onClick: () => onOpenDrawer({ kind: 'pillar', pillarId: 'cloud' }),
        },
        { label: 'Partner ecosystem', onClick: () => onOpenDrawer({ kind: 'industries' }) },
        { label: 'Quality & security', onClick: () => onOpenDrawer({ kind: 'governance' }) },
      ],
    },
    {
      heading: 'Direction',
      links: [
        {
          label: 'Regional & global reach',
          onClick: () => onOpenDrawer({ kind: 'strategy', tab: 'growth' }),
        },
        {
          label: 'Innovation & focus areas',
          onClick: () => onOpenDrawer({ kind: 'strategy', tab: 'innovation' }),
        },
        {
          label: 'Strategic partnerships',
          onClick: () => onOpenDrawer({ kind: 'strategy', tab: 'partnerships' }),
        },
        { label: 'Responsible technology', onClick: () => onOpenDrawer({ kind: 'governance' }) },
      ],
    },
    {
      heading: 'Connect',
      links: [
        {
          label: 'Talk to our team',
          onClick: () => onOpenDrawer({ kind: 'contact' }),
        },
        {
          label: 'Partner with us',
          onClick: () => onOpenDrawer({ kind: 'contact', topic: 'Strategic Partnership' }),
        },
        { label: 'Privacy & data care', onClick: () => onOpenDrawer({ kind: 'governance' }) },
        { label: 'General enquiries', onClick: () => onOpenDrawer({ kind: 'contact' }) },
      ],
    },
  ];

  return (
    <footer className="bg-ink-75 text-ink-600">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-14 pt-10 pb-28 sm:pb-6">
        <Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 sm:gap-x-8 gap-y-8 sm:gap-y-10 pb-8 sm:pb-10">
            {columns.map((col) => (
              <div key={col.heading}>
                <h3 className="text-[14px] font-semibold text-ink-700 mb-3">
                  {col.heading}
                </h3>
                <ul className="space-y-3 sm:space-y-2.5 text-[12.5px] sm:text-[11.5px] leading-snug">
                  {col.links.map((lnk) => (
                    <li key={lnk.label}>
                      <button
                        type="button"
                        onClick={lnk.onClick}
                        className="text-left text-ink-600 hover:text-ink-950 hover:underline underline-offset-2 transition-colors cursor-pointer"
                      >
                        {lnk.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="pt-4 border-t border-ink-150/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[12px] sm:text-[11.5px] text-ink-600">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
              <span className="inline-flex items-center gap-2 text-ink-700 w-full sm:w-auto">
                <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>English (East Africa · Global)</span>
              </span>
              <button
                type="button"
                onClick={() => onOpenDrawer({ kind: 'governance' })}
                className="hover:text-ink-950 hover:underline cursor-pointer"
              >
                Privacy &amp; Data Care
              </button>
              <button
                type="button"
                onClick={onOpenCookiePreferences}
                className="hover:text-ink-950 hover:underline cursor-pointer"
              >
                Cookie preferences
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
                Responsible technology
              </button>
              <span className="text-ink-600">© RACKROOT {new Date().getFullYear()}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
