"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import PracticeAreas from "@/components/sections/PracticeAreas";
import AboutFirm from "@/components/sections/AboutFirm";
import Attorneys from "@/components/sections/Attorneys";
import Insights from "@/components/sections/Insights";
import Footer from "@/components/layout/Footer";
import ConsultationModal from "@/components/modals/ConsultationModal";

export default function Home() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#0A1128] text-slate-100">
      <Navbar onOpenConsultation={() => setIsConsultationOpen(true)} />
      <Hero onOpenConsultation={() => setIsConsultationOpen(true)} />
      <PracticeAreas />
      <AboutFirm />
      <Attorneys onOpenConsultation={() => setIsConsultationOpen(true)} />
      <Insights />
      <Footer />
      <ConsultationModal 
        isOpen={isConsultationOpen} 
        onClose={() => setIsConsultationOpen(false)} 
      />
    </main>
  );
}