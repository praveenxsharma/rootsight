import React from "react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { ScrollProgressBar } from "@/components/stay22/ScrollProgressBar";
import { Stay22Navbar } from "@/components/stay22/Stay22Navbar";
import { PortalLensJourney } from "@/components/stay22/PortalLensJourney";
import { Stay22Hero } from "@/components/stay22/Stay22Hero";
import { Stay22ValueProps } from "@/components/stay22/Stay22ValueProps";
import { Stay22Products } from "@/components/stay22/Stay22Products";
import { InteractiveCyberLab } from "@/components/stay22/InteractiveCyberLab";
import { RootsightFounders } from "@/components/stay22/RootsightFounders";
import { Stay22CaseStudies } from "@/components/stay22/Stay22CaseStudies";
import { Stay22Faq } from "@/components/stay22/Stay22Faq";
import { RootsightContactSection } from "@/components/stay22/RootsightContactSection";
import { Stay22Footer } from "@/components/stay22/Stay22Footer";
import { Stay22ChatWidget } from "@/components/stay22/Stay22ChatWidget";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <ScrollProgressBar />
      <Stay22Navbar />
      <main className="relative w-full">
        <PortalLensJourney>
          <Stay22Hero />
          <Stay22ValueProps />
        </PortalLensJourney>
        <Stay22Products />
        <InteractiveCyberLab />
        <RootsightFounders />
        <Stay22CaseStudies />
        <Stay22Faq />
        <RootsightContactSection />
      </main>
      <Stay22Footer />
      <Stay22ChatWidget />
    </SmoothScrollProvider>
  );
}
