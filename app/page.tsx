"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ServicesGrid from "./components/ServicesGrid";
import CTABanner from "./components/CTABanner";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import EarlyAccessModal from "./components/EarlyAccessModal";
import SuccessModal from "./components/SuccessModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen]     = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const openModal  = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleSuccess = () => {
    setIsModalOpen(false);
    setIsSuccessOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#fcfcfc]">
      <Navbar />

      <main className="flex flex-col flex-1">
        <HeroSection onOpenModal={openModal} />
        <ServicesGrid />
        <CTABanner onOpenModal={openModal} />
        <ContactSection />
      </main>

      <Footer />

      <EarlyAccessModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSuccess={handleSuccess}
      />

      <SuccessModal
        isOpen={isSuccessOpen}
        onClose={() => setIsSuccessOpen(false)}
      />
    </div>
  );
}
