import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';

const WHATSAPP_NUMBER_INTL = '254711210541';

const REQUEST_TOPICS = [
  'IT Infrastructure',
  'Cloud Engineering',
  'Cybersecurity',
  'IoT & Edge',
  'Partnerships',
  'General Enquiry',
];

function WhatsAppIcon({ className = 'w-[17px] h-[17px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.07c-.24.68-1.42 1.3-1.96 1.38-.5.07-1.13.11-1.83-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.21-4.96-4.4-.14-.19-1.18-1.57-1.18-2.99s.75-2.12 1.01-2.41c.26-.29.58-.36.77-.36.19 0 .38 0 .55.01.18.01.41-.07.65.49.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.61 2 1.11.99 2.04 1.29 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37Z" />
    </svg>
  );
}

export function WhatsAppButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="WhatsApp us"
      className="pointer-events-auto w-[156px] sm:w-[164px] h-10 sm:h-11 px-3.5 sm:px-4 inline-flex items-center justify-center gap-2 text-ink-950 rounded-full fluent-acrylic-dark hover:bg-white transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
    >
      <WhatsAppIcon className="w-[17px] h-[17px] text-[#157347] shrink-0" />
      <span className="text-[13.5px] font-semibold">WhatsApp us</span>
    </button>
  );
}

interface WhatsAppRequestModalProps {
  open: boolean;
  onClose: () => void;
}

export function WhatsAppRequestModal({ open, onClose }: WhatsAppRequestModalProps) {
  const [name, setName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [topic, setTopic] = useState(REQUEST_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    setCopied(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const formattedMessage = useMemo(() => {
    const lines: string[] = ['Hello RACKROOT,'];
    const trimmedName = name.trim();
    const trimmedOrg = organisation.trim();
    if (trimmedName && trimmedOrg) {
      lines.push(`I'm ${trimmedName} from ${trimmedOrg}.`);
    } else if (trimmedName) {
      lines.push(`I'm ${trimmedName}.`);
    } else if (trimmedOrg) {
      lines.push(`Reaching out from ${trimmedOrg}.`);
    }
    lines.push(`Focus: ${topic}`);
    const trimmedMsg = message.trim();
    if (trimmedMsg) {
      lines.push('');
      lines.push(trimmedMsg);
    }
    return lines.join('\n');
  }, [name, organisation, topic, message]);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(
    formattedMessage,
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-heading"
    >
      <div
        className="absolute inset-0 bg-ink-900/40 backdrop-blur-[5px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[780px] max-h-[92dvh] md:max-h-[90vh] rounded-[14px] overflow-y-auto overscroll-contain md:overflow-hidden flex flex-col md:flex-row fluent-acrylic-strong hero-card-enter acrylic-scroll">
        {/* Left RACKROOT Cobalt Dispatch Column — smooth, zero grids */}
        <div className="shrink-0 w-full md:w-[290px] md:max-h-[90vh] md:overflow-y-auto bg-brand-600 text-white p-5 sm:p-7 flex flex-col justify-between gap-4 sm:gap-6 acrylic-scroll">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-teal-100 text-[12px] font-semibold">
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp · +254 711 210 541</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="md:hidden w-8 h-8 -mt-1 -mr-1 flex items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white transition-colors cursor-pointer shrink-0"
                aria-label="Close WhatsApp dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h2
              id="whatsapp-modal-heading"
              className="mt-2.5 sm:mt-3 font-display text-[21px] sm:text-[24px] font-semibold leading-[1.18] tracking-[-0.02em] text-white"
            >
              Message our team directly
            </h2>
            <p className="mt-2 text-[13px] leading-[1.55] text-white/85">
              Shape your note below—we open WhatsApp with everything filled in for you.
            </p>
          </div>

          {/* Live note preview inside brand cobalt column */}
          <div className="pt-4 border-t border-white/20 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono text-white/75">Draft message</span>
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="inline-flex items-center gap-1 text-[11.5px] font-medium text-teal-100 hover:text-white transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <p className="text-[12.5px] leading-[1.6] text-white whitespace-pre-wrap break-words font-sans">
              {formattedMessage}
            </p>
          </div>
        </div>

        {/* Right Frosted-Glass Composer Column */}
        <div className="flex-1 min-w-0 min-h-0 md:max-h-[90vh] md:overflow-y-auto p-5 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6 acrylic-scroll">
          <div className="space-y-4 sm:space-y-5">
            <div className="hidden md:flex items-center justify-between gap-4">
              <span className="text-[12.5px] font-semibold text-ink-700">Choose a topic</span>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 -mr-1.5 flex items-center justify-center rounded-full text-ink-600 hover:bg-ink-900/8 hover:text-ink-950 transition-colors cursor-pointer shrink-0"
                aria-label="Close WhatsApp dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="md:hidden text-[12px] font-semibold text-ink-600">
              Choose a topic
            </div>

            {/* Interactive Topic Selector Grid (replaces generic select box) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {REQUEST_TOPICS.map((item) => {
                const active = topic === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTopic(item)}
                    className={`min-h-9 px-2.5 py-1.5 text-[12px] sm:text-[12.5px] font-medium leading-tight rounded-[6px] transition-colors cursor-pointer text-center ${
                      active
                        ? 'bg-brand-600 text-white'
                        : 'bg-white/60 text-ink-700 border border-ink-900/10 hover:bg-white hover:text-ink-950'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            {/* Clean Hairline Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <label className="block">
                <span className="block text-[12px] font-medium text-ink-600 mb-1">
                  Your name
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Optional"
                  className="w-full h-10 px-0 bg-transparent border-0 border-b border-ink-900/20 text-[16px] sm:text-[14px] text-ink-950 placeholder:text-ink-400 focus:outline-none focus:border-brand-600 transition-colors"
                />
              </label>

              <label className="block">
                <span className="block text-[12px] font-medium text-ink-600 mb-1">
                  Organisation
                </span>
                <input
                  type="text"
                  value={organisation}
                  onChange={(e) => setOrganisation(e.target.value)}
                  placeholder="Optional"
                  className="w-full h-10 px-0 bg-transparent border-0 border-b border-ink-900/20 text-[16px] sm:text-[14px] text-ink-950 placeholder:text-ink-400 focus:outline-none focus:border-brand-600 transition-colors"
                />
              </label>
            </div>

            <label className="block pt-1">
              <span className="block text-[12px] font-medium text-ink-600 mb-1.5">
                How can we help?
              </span>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                maxLength={600}
                placeholder="Write a brief summary of your project or question..."
                className="w-full px-3.5 py-2.5 bg-white/55 border border-ink-900/12 rounded-[8px] text-[16px] sm:text-[13.5px] leading-[1.55] text-ink-950 placeholder:text-ink-400 focus:outline-none focus:bg-white focus:border-brand-600 transition-colors resize-none"
              />
            </label>
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="py-1 text-[13px] font-medium text-ink-600 hover:text-ink-950 transition-colors cursor-pointer text-center sm:text-left"
            >
              Cancel
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onClose()}
              className="w-full sm:w-auto h-10 px-5 inline-flex items-center justify-center gap-2 bg-[#157347] text-white text-[13.5px] font-semibold rounded-[8px] hover:bg-[#115C39] active:bg-[#0D482D] transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Open in WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
