import React from "react";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import CategorySection from "@/components/CategorySection";
import ClinicOwnerSection from "@/components/ClinicOwnerSection";
import WhatsAppOrderSection from "@/components/WhatsAppOrderSection";
import {
  FeaturedProductsSection,
  EditorialHealthSection,
  WhyChooseUsSection,
  NewsletterSection,
} from "@/components/HomeSections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CategorySection />
      <FeaturedProductsSection />
      <ClinicOwnerSection />
      <WhatsAppOrderSection />
      <EditorialHealthSection />
      <WhyChooseUsSection />
      <NewsletterSection />
    </>
  );
}
