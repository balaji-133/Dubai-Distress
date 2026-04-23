import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { MarketOpportunity } from "./components/MarketOpportunity";
import { DistressDeals } from "./components/DistressDeals";
import { WhyInvest } from "./components/WhyInvest";
import { HowItWorks } from "./components/HowItWorks";
import { Testimonials } from "./components/Testimonials";
import { FAQ } from "./components/FAQ";
import { LeadCapture } from "./components/LeadCapture";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="font-sans antialiased text-gray-900 selection:bg-gold selection:text-white">
      <Navigation />
      <main>
        <Hero />
        <MarketOpportunity />
        <DistressDeals />
        <WhyInvest />
        <HowItWorks />
        <Testimonials />
        <LeadCapture />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
