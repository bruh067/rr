import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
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
      className="panel-pop pointer-events-auto w-[calc(100vw-1.75rem)] sm:w-[376px] rounded-[14px] fluent-acrylic overflow-hidden"
    >
      <div className="p-4 sm:p-5">
        <h2 className="font-display text-[15px] font-semibold text-ink-950">
          Your cookie choices
        </h2>
        <p className="mt-1.5 text-[12.5px] sm:text-[13px] leading-[1.52] text-ink-800">
          Essential cookies keep the site working. Optional cookies remember preferences and help
          us understand site usage.
        </p>

        <div className="mt-3.5 sm:mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onAcceptAll}
            className="flex-1 sm:flex-none h-9 px-3.5 sm:px-4 bg-brand-600 text-white text-[13px] font-semibold rounded-[6px] hover:bg-brand-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={onDecline}
            className="flex-1 sm:flex-none h-9 px-3.5 sm:px-4 bg-white/65 text-ink-900 border border-ink-900/12 text-[13px] font-medium rounded-[6px] hover:bg-white/95 transition-colors cursor-pointer whitespace-nowrap"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={onEdit}
            className="h-9 px-2.5 sm:px-3 text-brand-700 text-[13px] font-semibold hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            Edit cookies
          </button>
        </div>
      </div>
    </aside>
  );
}

function ToggleSwitch({
  checked,
  disabled = false,
  label,
  onChange,
}: {
  checked: boolean;
  disabled?: boolean;
  label: string;
  onChange?: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-150 ${
        disabled ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'
      } ${checked ? 'bg-brand-600' : 'bg-ink-900/20'}`}
    >
      <span
        className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-sm transition-transform duration-150 ${
          checked ? 'translate-x-[22px]' : 'translate-x-[3px]'
        }`}
      />
    </button>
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

  const activeSummary = [
    'Essential',
    analytics ? 'Analytics' : null,
    preferences ? 'Preferences' : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-modal-heading"
    >
      <div
        className="backdrop-fade absolute inset-0 bg-ink-900/40 backdrop-blur-[5px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="modal-enter relative z-10 w-full max-w-[740px] max-h-[92dvh] md:max-h-[90vh] rounded-[14px] overflow-y-auto overscroll-contain md:overflow-hidden flex flex-col md:flex-row fluent-acrylic-strong acrylic-scroll">
        {/* Left RACKROOT Cobalt Summary Column — smooth, zero grids */}
        <div className="shrink-0 w-full md:w-[260px] md:max-h-[90vh] md:overflow-y-auto bg-brand-600 text-white p-5 sm:p-7 flex flex-col justify-between gap-4 sm:gap-6 acrylic-scroll">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[12px] font-medium text-teal-100">Privacy &amp; Data Care</span>
                <h2
                  id="cookie-modal-heading"
                  className="mt-2 font-display text-[21px] sm:text-[23px] font-semibold leading-[1.2] tracking-[-0.02em] text-white"
                >
                  Manage cookies
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="md:hidden w-8 h-8 -mt-1 -mr-1 flex items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white transition-colors cursor-pointer shrink-0"
                aria-label="Close cookie preferences"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-2.5 text-[13px] leading-[1.58] text-white/85">
              Control what this site stores in your browser. Changes apply immediately and can be
              updated anytime from the footer.
            </p>
          </div>

          <div className="pt-3.5 sm:pt-4 border-t border-white/20">
            <div className="text-[11px] font-mono text-white/75">Current selection</div>
            <div className="mt-1.5 text-[13px] font-medium text-white">{activeSummary}</div>
          </div>
        </div>

        {/* Right Frosted Toggle Sheet */}
        <div className="flex-1 min-w-0 min-h-0 md:max-h-[90vh] md:overflow-y-auto p-5 sm:p-8 flex flex-col justify-between gap-6 acrylic-scroll">
          <div>
            <div className="hidden md:flex items-center justify-between gap-4 pb-3 border-b border-ink-900/10">
              <span className="text-[12.5px] font-semibold text-ink-700">Categories</span>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 -mr-1.5 flex items-center justify-center rounded-full text-ink-600 hover:bg-ink-900/8 hover:text-ink-950 transition-colors cursor-pointer shrink-0"
                aria-label="Close cookie preferences"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="md:hidden text-[12px] font-semibold text-ink-600 pb-2 border-b border-ink-900/10">
              Categories
            </div>

            <div className="divide-y divide-ink-900/10">
              {/* Strictly necessary */}
              <div className="py-4 flex items-start justify-between gap-5">
                <div>
                  <h3 className="font-display text-[14.5px] font-semibold text-ink-950">
                    Strictly necessary
                  </h3>
                  <p className="mt-1 text-[13px] leading-[1.5] text-ink-700">
                    Core navigation, form checks, and storing your cookie choice. Always enabled.
                  </p>
                </div>
                <ToggleSwitch checked disabled label="Strictly necessary cookies always active" />
              </div>

              {/* Analytics */}
              <div className="py-4 flex items-start justify-between gap-5">
                <div>
                  <h3 className="font-display text-[14.5px] font-semibold text-ink-950">
                    Analytics &amp; performance
                  </h3>
                  <p className="mt-1 text-[13px] leading-[1.5] text-ink-700">
                    First-party session cookie to understand general visits and page speed.
                  </p>
                </div>
                <ToggleSwitch
                  checked={analytics}
                  onChange={setAnalytics}
                  label="Toggle analytics and performance cookies"
                />
              </div>

              {/* Preferences */}
              <div className="py-4 flex items-start justify-between gap-5">
                <div>
                  <h3 className="font-display text-[14.5px] font-semibold text-ink-950">
                    Preferences &amp; convenience
                  </h3>
                  <p className="mt-1 text-[13px] leading-[1.5] text-ink-700">
                    Remembers site preferences to make repeat visits smoother.
                  </p>
                </div>
                <ToggleSwitch
                  checked={preferences}
                  onChange={setPreferences}
                  label="Toggle preference cookies"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => onSave({ analytics: false, preferences: false })}
              className="py-1 text-[13px] font-medium text-ink-600 hover:text-ink-950 transition-colors cursor-pointer text-center sm:text-left"
            >
              Essential only
            </button>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onSave({ analytics, preferences })}
                className="flex-1 sm:flex-none h-10 sm:h-9 px-4 bg-white/70 text-ink-900 border border-ink-900/12 text-[13px] font-semibold rounded-[8px] hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
              >
                Save choice
              </button>
              <button
                type="button"
                onClick={() => onSave({ analytics: true, preferences: true })}
                className="flex-1 sm:flex-none h-10 sm:h-9 px-4 bg-brand-600 text-white text-[13px] font-semibold rounded-[8px] hover:bg-brand-700 transition-colors cursor-pointer whitespace-nowrap"
              >
                Accept all
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
