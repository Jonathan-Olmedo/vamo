import dynamic from "next/dynamic";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TickerBar } from "@/components/sections/TickerBar";
import { ProblemSection } from "@/components/sections/ProblemSection";

// Lazy-load below-the-fold sections to reduce initial JS bundle
const BeforeAfterVamo = dynamic(() =>
  import("@/components/sections/BeforeAfterVamo").then((m) => m.BeforeAfterVamo)
);
const ProductFeatures = dynamic(() =>
  import("@/components/sections/ProductFeatures").then((m) => m.ProductFeatures)
);
const HowItWorks = dynamic(() =>
  import("@/components/sections/HowItWorks").then((m) => m.HowItWorks)
);
const ForEmployers = dynamic(() =>
  import("@/components/sections/ForEmployers").then((m) => m.ForEmployers)
);
const BuiltForYou = dynamic(() =>
  import("@/components/sections/BuiltForYou").then((m) => m.BuiltForYou)
);
const TrustSecurity = dynamic(() =>
  import("@/components/sections/TrustSecurity").then((m) => m.TrustSecurity)
);
const Industries = dynamic(() =>
  import("@/components/sections/Industries").then((m) => m.Industries)
);
const FinalCTA = dynamic(() =>
  import("@/components/sections/FinalCTA").then((m) => m.FinalCTA)
);
const Footer = dynamic(() =>
  import("@/components/sections/Footer").then((m) => m.Footer)
);

export default function Home() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="bg-white flex flex-col items-start relative w-full min-h-screen overflow-x-hidden"
      >
        <section id="hero" className="w-full">
          <Hero />
        </section>
        <TickerBar />
        <section id="before-after" className="w-full">
          <BeforeAfterVamo />
        </section>
        <section id="why-vamo" className="w-full">
          <ProblemSection />
        </section>
        <section id="product" className="w-full scroll-mt-20">
          <ProductFeatures />
        </section>
        <section id="how-it-works" className="w-full scroll-mt-20">
          <HowItWorks />
        </section>
        <section id="employers" className="w-full scroll-mt-20">
          <ForEmployers />
        </section>
        <section id="built-for-you" className="w-full">
          <BuiltForYou />
        </section>
        <section id="security" className="w-full scroll-mt-20">
          <TrustSecurity />
        </section>
        <section id="industries" className="w-full scroll-mt-20">
          <Industries />
        </section>
        <section id="cta" className="w-full scroll-mt-20">
          <FinalCTA />
        </section>
      </main>
      <Footer />
    </>
  );
}
