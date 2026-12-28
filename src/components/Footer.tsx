import { BrandMark, Container } from '../design-system/components';
import { PDF_PROFILE_URL } from '../data/rackroot';
import type { AppView } from './Navbar';

interface FooterProps {
  onNavigateView: (view: AppView, sectionId?: string) => void;
}

export function Footer({ onNavigateView }: FooterProps) {
  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, view: AppView, sectionId?: string) => {
    e.preventDefault();
    onNavigateView(view, sectionId);
  };

  return (
    <footer className="bg-ink-950 text-ink-300">
      <div className="h-[2px] w-full rackroot-brand-rule" aria-hidden="true" />
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#top"
              onClick={(e) => handleJump(e, 'corporate', 'top')}
              className="inline-flex items-center gap-2.5"
            >
              <BrandMark size={26} />
              <span className="font-display text-[17px] font-bold tracking-[0.06em] text-white">
                RACKROOT
              </span>
            </a>
            <p className="text-[14px] leading-[1.65] text-ink-400 max-w-[38ch]">
              Intelligence in Every Connection. Engineering IT &amp; digital infrastructure, cloud
              platforms, cybersecurity and intelligent connected systems.
            </p>
            <div className="text-[12.5px] text-ink-500">
              Kenya · Africa · Global
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="text-[13px] font-semibold text-white">Company</div>
            <ul className="space-y-2.5 text-[13.5px]">
              <li>
                <a href="#about" onClick={(e) => handleJump(e, 'corporate', 'about')} className="hover:text-white transition-colors">
                  About RACKROOT
                </a>
              </li>
              <li>
                <a href="#industries" onClick={(e) => handleJump(e, 'corporate', 'industries')} className="hover:text-white transition-colors">
                  Industries
                </a>
              </li>
              <li>
                <a href="#strategy" onClick={(e) => handleJump(e, 'corporate', 'strategy')} className="hover:text-white transition-colors">
                  Growth Strategy
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleJump(e, 'corporate', 'contact')} className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-[13px] font-semibold text-white">Capabilities</div>
            <ul className="space-y-2.5 text-[13.5px]">
              <li>
                <a href="#solutions" onClick={(e) => handleJump(e, 'corporate', 'solutions')} className="hover:text-white transition-colors">
                  IT &amp; Digital Infrastructure
                </a>
              </li>
              <li>
                <a href="#solutions" onClick={(e) => handleJump(e, 'corporate', 'solutions')} className="hover:text-white transition-colors">
                  Cloud &amp; Platform Engineering
                </a>
              </li>
              <li>
                <a href="#solutions" onClick={(e) => handleJump(e, 'corporate', 'solutions')} className="hover:text-white transition-colors">
                  Cybersecurity &amp; Digital Trust
                </a>
              </li>
              <li>
                <a href="#solutions" onClick={(e) => handleJump(e, 'corporate', 'solutions')} className="hover:text-white transition-colors">
                  IoT &amp; Intelligent Systems
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="text-[13px] font-semibold text-white">Resources</div>
            <ul className="space-y-2.5 text-[13.5px]">
              <li>
                <a
                  href="#design-system"
                  onClick={(e) => handleJump(e, 'design-system')}
                  className="hover:text-white transition-colors"
                >
                  Fluent Design System
                </a>
              </li>
              <li>
                <a href="#delivery" onClick={(e) => handleJump(e, 'corporate', 'delivery')} className="hover:text-white transition-colors">
                  Delivery Framework
                </a>
              </li>
              <li>
                <a
                  href={PDF_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Company Profile PDF
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12.5px] text-ink-500">
          <div>© {new Date().getFullYear()} RACKROOT. Technology without boundaries.</div>
          <div>
            Prepared from the RACKROOT Company Profile. Confirm corporate particulars prior to external publication.
          </div>
        </div>
      </Container>
    </footer>
  );
}
