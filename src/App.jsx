import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import TrustSection from "./components/TrustSection";
import HowItWorks from "./components/HowItWorks";
import DashboardPreview from "./components/DashboardPreview";
import KeyFeatures from "./components/KeyFeatures";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";

/**
 * App — Main layout assembling all landing page sections.
 * Each section scrolls smoothly via anchor links in the Navbar and CTAs.
 */
const App = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      {/* Work-in-progress warning banner */}
      <div className="fixed top-[65px] right-0 left-0 z-40 border-b border-amber-500/30 bg-amber-500/10 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-6 py-2 text-center text-sm text-amber-300">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span>
            <strong>Work in Progress</strong> — This platform is currently under active development. All data shown is dummy/placeholder data and does not represent real MP performance.
          </span>
        </div>
      </div>

      <main>
        <HeroSection />
        <TrustSection />
        <HowItWorks />
        <DashboardPreview />
        <KeyFeatures />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default App;
