import { useState, useCallback, useEffect } from 'react';
import { Navbar, type DrawerTopic } from './components/Navbar';
import { Hero } from './components/Hero';
import { MicrosoftHome } from './components/MicrosoftHome';
import { DetailDrawer } from './components/DetailDrawer';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';
import { CookieBanner, CookiePreferencesModal } from './components/CookieConsent';
import {
  applyCookieCollection,
  loadCookieConsent,
  saveCookieConsent,
  type CookiePreferences,
} from './lib/cookies';

export default function App() {
  const [drawerTopic, setDrawerTopic] = useState<DrawerTopic | null>(null);
  const [cookiePrefs, setCookiePrefs] = useState<CookiePreferences | null>(null);
  const [showCookieBanner, setShowCookieBanner] = useState(false);
  const [showCookieModal, setShowCookieModal] = useState(false);

  // Resolve dynamic canonical & OpenGraph URLs for SPA SEO
  useEffect(() => {
    const url = window.location.origin + window.location.pathname;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = url;
  }, []);

  // Load saved cookie consent and apply collection choice
  useEffect(() => {
    const saved = loadCookieConsent();
    if (saved) {
      setCookiePrefs(saved);
      applyCookieCollection(saved);
      setShowCookieBanner(false);
    } else {
      setShowCookieBanner(true);
    }
  }, []);

  const handleOpenDrawer = useCallback((topic: DrawerTopic) => {
    setDrawerTopic(topic);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setDrawerTopic(null);
  }, []);

  const handleSaveCookies = useCallback((choice: { analytics: boolean; preferences: boolean }) => {
    const next = saveCookieConsent(choice);
    setCookiePrefs(next);
    setShowCookieBanner(false);
    setShowCookieModal(false);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink-900">
      <Navbar onOpenDrawer={handleOpenDrawer} />

      <main className="flex-1">
        <Hero onOpenDrawer={handleOpenDrawer} />
        <MicrosoftHome onOpenDrawer={handleOpenDrawer} />
      </main>

      <Footer
        onOpenDrawer={handleOpenDrawer}
        onOpenCookiePreferences={() => setShowCookieModal(true)}
      />

      <DetailDrawer
        topic={drawerTopic}
        onClose={handleCloseDrawer}
        onSwitchTopic={handleOpenDrawer}
      />

      <CookiePreferencesModal
        open={showCookieModal}
        initialPreferences={cookiePrefs}
        onClose={() => setShowCookieModal(false)}
        onSave={handleSaveCookies}
      />

      {/* Bottom-right floating stack: Chatbot button right above the Cookie permission popup */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
        <ChatWidget onOpenDrawer={handleOpenDrawer} />
        <CookieBanner
          visible={showCookieBanner}
          onAcceptAll={() => handleSaveCookies({ analytics: true, preferences: true })}
          onDecline={() => handleSaveCookies({ analytics: false, preferences: false })}
          onEdit={() => setShowCookieModal(true)}
        />
      </div>
    </div>
  );
}
