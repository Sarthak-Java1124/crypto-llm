import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProblemSection from "./components/ProblemSection";
import SolutionSection from "./components/SolutionSection";
import HowItWorksSection from "./components/HowItWorksSection";
import IncentiveSection from "./components/IncentiveSection";
import UseCasesSection from "./components/UseCasesSection";
import MetricsSection from "./components/MetricsSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
        <IncentiveSection />
        <UseCasesSection />
        <MetricsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
