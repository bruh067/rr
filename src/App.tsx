import { useState, useCallback } from 'react';
import { Navbar, type AppView, type DrawerTopic } from './components/Navbar';
import { Hero } from './components/Hero';
import { MicrosoftHome } from './components/MicrosoftHome';
import { DetailDrawer } from './components/DetailDrawer';
import { Footer } from './components/Footer';
import { DesignSystemView } from './components/DesignSystemView';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('corporate');
  const [drawerTopic, setDrawerTopic] = useState<DrawerTopic | null>(null);

  const handleNavigateView = useCallback((view: AppView) => {
    setActiveView(view);
    setDrawerTopic(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenDrawer = useCallback((topic: DrawerTopic) => {
    setDrawerTopic(topic);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setDrawerTopic(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink-900">
      <Navbar
        activeView={activeView}
        onNavigateView={handleNavigateView}
        onOpenDrawer={handleOpenDrawer}
      />

      <main className="flex-1">
        {activeView === 'design-system' ? (
          <DesignSystemView onBackToSite={() => handleNavigateView('corporate')} />
        ) : (
          <>
            <Hero onOpenDrawer={handleOpenDrawer} />
            <MicrosoftHome
              onOpenDrawer={handleOpenDrawer}
              onNavigateView={handleNavigateView}
            />
          </>
        )}
      </main>

      <Footer
        onNavigateView={handleNavigateView}
        onOpenDrawer={handleOpenDrawer}
      />

      <DetailDrawer
        topic={drawerTopic}
        onClose={handleCloseDrawer}
        onSwitchTopic={handleOpenDrawer}
      />
    </div>
  );
}
