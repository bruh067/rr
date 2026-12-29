export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  preferences: boolean;
  updatedAt: string;
}

const CONSENT_STORAGE_KEY = 'rackroot_cookie_consent_v1';
const ANALYTICS_COOKIE_NAME = 'rr_analytics_session';
const PREFS_COOKIE_NAME = 'rr_site_prefs';
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

function setCookie(name: string, value: string, maxAgeSeconds: number) {
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax`;
}

function clearCookie(name: string) {
  document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
}

function getCookie(name: string): string | null {
  const prefix = `${name}=`;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

function generateSessionToken(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID().slice(0, 12);
  }
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function loadCookieConsent(): CookiePreferences | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    if (typeof parsed.analytics !== 'boolean' || typeof parsed.preferences !== 'boolean') {
      return null;
    }
    return {
      necessary: true,
      analytics: parsed.analytics,
      preferences: parsed.preferences,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function applyCookieCollection(prefs: CookiePreferences): void {
  if (prefs.analytics) {
    const existing = getCookie(ANALYTICS_COOKIE_NAME);
    if (!existing) {
      setCookie(ANALYTICS_COOKIE_NAME, generateSessionToken(), 60 * 60 * 24 * 30);
    }
  } else {
    clearCookie(ANALYTICS_COOKIE_NAME);
  }

  if (prefs.preferences) {
    setCookie(PREFS_COOKIE_NAME, 'enabled', ONE_YEAR_SECONDS);
  } else {
    clearCookie(PREFS_COOKIE_NAME);
  }
}

export function saveCookieConsent(
  choice: Pick<CookiePreferences, 'analytics' | 'preferences'>,
): CookiePreferences {
  const record: CookiePreferences = {
    necessary: true,
    analytics: Boolean(choice.analytics),
    preferences: Boolean(choice.preferences),
    updatedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota / privacy mode failures and still apply cookie choice in-session.
  }

  applyCookieCollection(record);
  return record;
}
