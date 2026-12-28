import { useState, useCallback } from 'react';
import { Navbar, type AppView } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SolutionsSection } from './components/SolutionsSection';
import { IndustriesSection } from './components/IndustriesSection';
import { DeliveryGovernanceSection } from './components/DeliveryGovernanceSection';
import { StrategyCommitmentSection } from './components/StrategyCommitmentSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DesignSystemView } from './components/DesignSystemView';
import type { ServicePillar } from './data/rackroot';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('corporate');
  const [activePillarId, setActivePillarId] = useState<ServicePillar['id']>('infrastructure');
  const [contactTopic, setContactTopic] = useState<string | undefined>(undefined);

  const scrollToSection = useCallback((sectionId?: string) => {
    if (!sectionId || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavigateView = useCallback(
    (view: AppView, sectionId?: string) => {
      if (view === 'design-system') {
        setActiveView('design-system');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (activeView !== 'corporate') {
        setActiveView('corporate');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => scrollToSection(sectionId));
        });
      } else {
        scrollToSection(sectionId);
      }
    },
    [activeView, scrollToSection]
  );

  const handleSelectPillar = useCallback(
    (pillarId: ServicePillar['id']) => {
      setActivePillarId(pillarId);
      handleNavigateView('corporate', 'solutions');
    },
    [handleNavigateView]
  );

  const handleRequestScope = useCallback(
    (topic: string) => {
      setContactTopic(topic);
      handleNavigateView('corporate', 'contact');
    },
    [handleNavigateView]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink-900">
      <Navbar activeView={activeView} onNavigateView={handleNavigateView} />

      <main className="flex-1">
        {activeView === 'design-system' ? (
          <DesignSystemView onBackToSite={() => handleNavigateView('corporate', 'top')} />
        ) : (
          <>
            <Hero
              onSelectPillar={handleSelectPillar}
              onStartConversation={() => handleNavigateView('corporate', 'contact')}
            />
            <AboutSection />
            <SolutionsSection
              activePillarId={activePillarId}
              onChangePillar={setActivePillarId}
              onRequestScope={handleRequestScope}
            />
            <IndustriesSection />
            <DeliveryGovernanceSection />
            <StrategyCommitmentSection
              onStartPartnership={() => handleRequestScope('Strategic Partnership')}
            />
            <ContactSection preselectedTopic={contactTopic} />
          </>
        )}
      </main>

      <Footer onNavigateView={handleNavigateView} />
    </div>
  );
}
