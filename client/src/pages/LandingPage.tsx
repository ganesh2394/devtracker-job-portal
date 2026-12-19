import HeroSection from "../components/landing/HeroSection";
import PreviewSection from "../components/landing/PreviewSection";
import FeaturesSection from "../components/landing/FeaturesSection";
import HowItWorksSection from "../components/landing/HowItWorksSection";
import BenefitsSection from "../components/landing/BenefitsSection";
import CTASection from "../components/landing/CTASection";
import Footer from "../components/landing/Footer";
import LandingNavbar from "../components/landing/LandingNavbar";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-blue-500/30 selection:text-blue-200">
      <LandingNavbar />
      {/* pt-20 prevents the fixed h-20 navbar from overlapping the HeroSection */}
      <main className="overflow-x-hidden pt-2">
        <HeroSection />
        <PreviewSection />
        <FeaturesSection />
        <HowItWorksSection />
        <BenefitsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
