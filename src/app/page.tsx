"use client";
import AboutSection from "./components/Home/AboutSection";
import ContactSection from "./components/Home/ContactSection";
import HeroSection from "./components/Home/HeroSection";
import InstallationsInfo from "./components/Home/InstallationsInfo";
import ProductSection from "./components/Home/ProductSection";
import ServiceAssurance from "./components/Home/ServiceAssurance";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProductSection />
      <InstallationsInfo />
      <AboutSection />
      <ContactSection />
      <ServiceAssurance />
    </>
  );
}
