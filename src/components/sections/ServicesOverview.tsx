import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import Button from "@/components/ui/Button";
import { services } from "@/lib/services";

export default function ServicesOverview() {
  return (
    <section className="bg-brand-light py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Our Services"
          title="Everything you need to communicate at scale"
          description="From Bulk SMS to Cloud Telephony, TRUST CONNECT gives startups, enterprises and agencies a complete communication platform in one place."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/services" variant="outline" size="lg">
            View All Services
          </Button>
        </div>
      </Container>
    </section>
  );
}
