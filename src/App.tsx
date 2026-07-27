import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { SpotlightCakes } from './components/SpotlightCakes';
import { MenuSection } from './components/MenuSection';
import { CustomCakes } from './components/CustomCakes';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { InstagramSection } from './components/InstagramSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { CakeModal } from './components/CakeModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCake, setSelectedCake] = useState<string | undefined>(undefined);

  const handleOpenModal = (cakeName?: string) => {
    setSelectedCake(cakeName);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#3d1e28] font-sans selection:bg-pink-200 selection:text-rose-900 antialiased overflow-x-hidden">
      {/* Main Header Navbar */}
      <Navbar onOpenOrderModal={handleOpenModal} />

      {/* Main Content Sections */}
      <main>
        <Hero onOpenOrderModal={handleOpenModal} />
        <About />
        <SpotlightCakes onOpenOrderModal={handleOpenModal} />
        <MenuSection onOpenOrderModal={handleOpenModal} />
        <CustomCakes onOpenOrderModal={handleOpenModal} />
        <WhyChooseUs />
        <Gallery onOpenOrderModal={handleOpenModal} />
        <Reviews />
        <InstagramSection />
        <FAQSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Action Buttons (WhatsApp, Phone, Instagram, ScrollTop) */}
      <FloatingActions />

      {/* Interactive Order & Customization Modal */}
      <CakeModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialCakeName={selectedCake}
      />
    </div>
  );
}
