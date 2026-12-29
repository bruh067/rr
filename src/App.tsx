import { useState, useCallback } from 'react';
import { Navbar, type DrawerTopic } from './components/Navbar';
import { Hero } from './components/Hero';
import { MicrosoftHome } from './components/MicrosoftHome';
import { DetailDrawer } from './components/DetailDrawer';
import { Footer } from './components/Footer';

export default function App() {
  const [drawerTopic, setDrawerTopic] = useState<DrawerTopic | null>(null);

  const handleOpenDrawer = useCallback((topic: DrawerTopic) => {
    setDrawerTopic(topic);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setDrawerTopic(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink-900">
      <Navbar onOpenDrawer={handleOpenDrawer} />

      <main className="flex-1">
        <Hero onOpenDrawer={handleOpenDrawer} />
        <MicrosoftHome onOpenDrawer={handleOpenDrawer} />
      </main>

      <Footer onOpenDrawer={handleOpenDrawer} />

      <DetailDrawer
        topic={drawerTopic}
        onClose={handleCloseDrawer}
        onSwitchTopic={handleOpenDrawer}
      />
    </div>
  );
}
