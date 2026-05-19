import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import DashboardPreview from "@/components/DashboardPreview";
import Benefits from "@/components/Benefits";
import Testimonials from "@/components/Testimonials";
import PricingCards from "@/components/PricingCards";
import SectionHeader from "@/components/SectionHeader";
import CTABanner from "@/components/CTABanner";
import FAQ from "@/components/FAQ";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Features />
      <HowItWorks />
      <DashboardPreview />
      <Benefits />
      <Testimonials />
      <section className="section-pad relative">
        <div className="container-x">
          <SectionHeader
            eyebrow="Pricing"
            title={
              <>
                Simple, transparent <span className="text-gradient">pricing</span>
              </>
            }
            description="Pick a plan that scales with your AI search ambitions. Switch or cancel anytime."
          />
          <div className="mt-12">
            <PricingCards />
          </div>
        </div>
      </section>
      <FAQ />
      <CTABanner />
    </>
  );
}
