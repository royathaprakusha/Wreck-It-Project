import About from "../components/About";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Work from "../components/Work";
import Workflow from "../components/Workflow";
import Reviews from "../components/Reviews";
import Testimonials from "../components/Testimonials";
import Faq from "../components/Faq";
import CtaSection from "../components/CtaSection";
import { siteConfig } from "../lib/seo";

export const metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Services />
      <Work />
      <Workflow />
      <Reviews />
      <Testimonials />
      <Faq />
      <CtaSection />
    </div>
  );
}
