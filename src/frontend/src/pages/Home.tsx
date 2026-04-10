import { Layout } from "@/components/Layout";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "./sections/ContactSection";
import { CtaSection } from "./sections/CtaSection";
import { DashboardSection } from "./sections/DashboardSection";
import { FooterSection } from "./sections/FooterSection";
import { HeroSection } from "./sections/HeroSection";
import { OfferSection } from "./sections/OfferSection";
import { ProblemSection } from "./sections/ProblemSection";
import { ProcessSection } from "./sections/ProcessSection";
import { ResultsSection } from "./sections/ResultsSection";
import { ServicesSection } from "./sections/ServicesSection";
import { SolutionSection } from "./sections/SolutionSection";
import { TrustSection } from "./sections/TrustSection";

export default function Home() {
  return (
    <Layout>
      <Navbar />
      <main>
        <HeroSection />
        <TrustSection />
        <ProblemSection />
        <SolutionSection />
        <ServicesSection />
        <ProcessSection />
        <ResultsSection />
        <DashboardSection />
        <OfferSection />
        <CtaSection />
        <ContactSection />
      </main>
      <FooterSection />
    </Layout>
  );
}
