import Hero from "@/components/sections/Hero";
import ServicesOverview from "@/components/sections/ServicesOverview";
import WhyChoose from "@/components/sections/WhyChoose";
import SolutionsForBusiness from "@/components/sections/SolutionsForBusiness";
import HowItWorks from "@/components/sections/HowItWorks";
import ApiIntegration from "@/components/sections/ApiIntegration";
import Industries from "@/components/sections/Industries";
import FAQ from "@/components/sections/FAQ";
import CTASection from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <WhyChoose />
      <SolutionsForBusiness />
      <HowItWorks />
      <ApiIntegration />
      <Industries />
      <FAQ />
      <CTASection />
    </>
  );
}
