import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import HeroSection from "@/components/sections/HeroSection";
import TrustBarSection from "@/components/sections/TrustBarSection";
import ServicesSection from "@/components/sections/ServicesSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import AboutSection from "@/components/sections/AboutSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import OrderFlowSection from "@/components/sections/OrderFlowSection";
import FaqSection from "@/components/sections/FaqSection";
import CtaSection from "@/components/sections/CtaSection";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <HeroSection />
        <TrustBarSection />
        <ServicesSection />
        <PortfolioSection />
        <AboutSection />
        <WhyChooseUsSection />
        <OrderFlowSection />
        <FaqSection />
        <CtaSection />
      </main>

      <Footer />
    </div>
  );
}