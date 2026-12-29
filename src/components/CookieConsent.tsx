import { useEffect, useState } from 'react';
import { Cookie, X } from 'lucide-react';
import type { CookiePreferences } from '../lib/cookies';

interface CookieBannerProps {
  visible: boolean;
  onAcceptAll: () => void;
  onDecline: () => void;
  onEdit: () => void;
}

export function CookieBanner({ visible, onAcceptAll, onDecline, onEdit }: CookieBannerProps) {
  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie preferences"
      className="pointer-events-auto w-[calc(100vw-2rem)] sm:w-[376px] rounded-[12px] fluent-acrylic overflow-hidden hero-card-enter"
    >
      <div className="h-[2px] w-full rackroot-brand-rule opacity-90" aria-hidden="true" />
      <div className="p-5">
        <div className="flex items-start gap-2.5">
          <Cookie className="w-4 h-4 text-brand-600 mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <h2 className="font-display text-[15px] font-semibold text-ink-950">
              Your cookie choices
            </h2>
            <p className="mt-1.5 text-[13px] leading-[1.55] text-ink-800">
              We use essential cookies to keep this site working, and optional cookies to remember
              preferences and understand site usage.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onAcceptAll}
            className="h-9 px-4 bg-brand-600/95 text-white text-[13px] font-semibold rounded-[6px] hover:bg-brand-700 active:bg-brand-800 transition-colors cursor-pointer whitespace-nowrap"
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={onDecline}
            className="h-9 px-4 bg-white/65 text-ink-900 border border-ink-900/12 text-[13px] font-medium rounded-[6px] hover:bg-white/90 transition-colors cursor-pointer whitespace-nowrap"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={onEdit}
            className="h-9 px-3 text-brand-700 text-[13px] font-semibold hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            Edit cookies
          </button>
        </div>
      </div>
    </aside>
  );
}

interface CookiePreferencesModalProps {
  open: boolean;
  initialPreferences: CookiePreferences | null;
  onClose: () => void;
  onSave: (choice: { analytics: boolean; preferences: boolean }) => void;
}

export function CookiePreferencesModal({
  open,
  initialPreferences,
  onClose,
  onSave,
}: CookiePreferencesModalProps) {
  const [analytics, setAnalytics] = useState(initialPreferences?.analytics ?? false);
  const [preferences, setPreferences] = useState(initialPreferences?.preferences ?? true);

  useEffect(() => {
    if (!open) return;
    setAnalytics(initialPreferences?.analytics ?? false);
    setPreferences(initialPreferences?.preferences ?? true);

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
  }, [open, initialPreferences, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-modal-heading"
    >
      <div
        className="absolute inset-0 bg-ink-950/45 backdrop-blur-[4px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[540px] max-h-[88vh] rounded-[12px] fluent-acrylic-strong flex flex-col overflow-hidden hero-card-enter">
        <div className="h-[2px] w-full rackroot-brand-rule shrink-0 opacity-90" aria-hidden="true" />

        <div className="px-6 py-5 border-b border-ink-900/10 bg-white/40 flex items-start justify-between gap-4 shrink-0">
          <div>
            <div className="text-[12px] font-medium text-brand-700 mb-1">Privacy &amp; Data Care</div>
            <h2
              id="cookie-modal-heading"
              className="font-display text-[22px] font-semibold tracking-[-0.02em] text-ink-950 leading-tight"
            >
              Manage cookie preferences
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-[6px] bg-white/60 border border-ink-900/10 text-ink-700 hover:bg-white/90 hover:text-ink-950 cursor-pointer shrink-0 transition-colors"
            aria-label="Close cookie preferences"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4 acrylic-scroll">
          <p className="text-[13.5px] leading-[1.6] text-ink-700">
            Choose which optional cookies you allow on this device. You can update or withdraw your
            choice anytime from the footer.
          </p>

          <div className="divide-y divide-ink-900/10 bg-white/55 border border-white/80 rounded-[8px] overflow-hidden">
            {/* Strictly Necessary */}
            <div className="p-4 flex items-start justify-between gap-4 bg-white/35">
              <div>
                <h3 className="font-display text-[14px] font-semibold text-ink-950">
                  Strictly necessary
                </h3>
                <p className="mt-1 text-[13px] leading-[1.5] text-ink-700">
                  Required for core site navigation, form validation, and saving your cookie
                  selection.
                </p>
              </div>
              <span className="text-[12px] font-medium text-ink-600 whitespace-nowrap pt-0.5 shrink-0">
                Always active
              </span>
            </div>

            {/* Analytics */}
            <label className="p-4 flex items-start justify-between gap-4 cursor-pointer hover:bg-white/60 transition-colors">
              <div>
                <span className="block font-display text-[14px] font-semibold text-ink-950">
                  Analytics &amp; performance
                </span>
                <span className="mt-1 block text-[13px] leading-[1.5] text-ink-700">
                  Helps measure general visits and page responsiveness with a first-party session
                  cookie.
                </span>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-1 w-4 h-4 accent-brand-600 cursor-pointer shrink-0"
              />
            </label>

            {/* Preferences */}
            <label className="p-4 flex items-start justify-between gap-4 cursor-pointer hover:bg-white/60 transition-colors">
              <div>
                <span className="block font-display text-[14px] font-semibold text-ink-950">
                  Preferences &amp; convenience
                </span>
                <span className="mt-1 block text-[13px] leading-[1.5] text-ink-700">
                  Remembers display choices and helps streamline repeat visits to RACKROOT.
                </span>
              </div>
              <input
                type="checkbox"
                checked={preferences}
                onChange={(e) => setPreferences(e.target.checked)}
                className="mt-1 w-4 h-4 accent-brand-600 cursor-pointer shrink-0"
              />
            </label>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-ink-900/10 bg-white/45 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onSave({ analytics: false, preferences: false })}
            className="h-9 px-3.5 text-[13px] font-medium text-ink-800 hover:text-ink-950 hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            Decline optional
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSave({ analytics, preferences })}
              className="h-9 px-4 bg-white/70 text-ink-900 border border-ink-900/12 text-[13px] font-semibold rounded-[6px] hover:bg-white/95 transition-colors cursor-pointer whitespace-nowrap"
            >
              Save preferences
            </button>
            <button
              type="button"
              onClick={() => onSave({ analytics: true, preferences: true })}
              className="h-9 px-4 bg-brand-600/95 text-white text-[13px] font-semibold rounded-[6px] hover:bg-brand-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              Accept all
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
