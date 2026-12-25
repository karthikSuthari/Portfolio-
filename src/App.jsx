import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EventBridgeSpotlight from './components/EventBridgeSpotlight';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import AchievementsSection from './components/AchievementsSection';
import LeadershipSection from './components/LeadershipSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ImageModal from './components/ImageModal';
import ConnectModal from './components/ConnectModal';

export default function App() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [connectModalOpen, setConnectModalOpen] = useState(false);

  const handleClosePhoto = useCallback(() => setSelectedPhoto(null), []);
  const handleCloseConnect = useCallback(() => setConnectModalOpen(false), []);

  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-900 selection:bg-zinc-900 selection:text-white">
      <Navbar onOpenConnect={() => setConnectModalOpen(true)} />

      <main id="main-content">
        <Hero onOpenConnect={() => setConnectModalOpen(true)} />
        <EventBridgeSpotlight />
        <ProjectsSection />
        <SkillsSection />
        <AchievementsSection onSelectImage={setSelectedPhoto} />
        <LeadershipSection />
        <EducationSection />
        <ContactSection onOpenConnect={() => setConnectModalOpen(true)} />
      </main>

      <Footer />

      {selectedPhoto && <ImageModal item={selectedPhoto} onClose={handleClosePhoto} />}
      {connectModalOpen && <ConnectModal onClose={handleCloseConnect} />}
    </div>
  );
}
