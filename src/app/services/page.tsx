import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import CTASection from "@/components/sections/CTASection";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore TRUST CONNECT's business communication services — Bulk SMS, WhatsApp Business API, Voice API, Cloud Telephony, OTP services and enterprise CPaaS solutions.",
};

const enterprise = services.find(
  (s) => s.slug === "enterprise-communication",
)!;

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What We Do"
        title="Our Communication Services"
        description="A complete suite of business communication and telecom solutions — built to help you connect with customers across every channel."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our Services"
            title="Communication solutions for every need"
            description="From messaging to voice and cloud telephony, choose the services that fit your business — or combine them into one platform."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      {/* Enterprise highlight */}
      <section id="enterprise" className="scroll-mt-24 bg-brand-light py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="mb-3 inline-flex items-center rounded-full border border-brand-purple/15 bg-brand-purple/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-purple">
                Enterprise
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                {enterprise.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {enterprise.summary}
              </p>
              <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {enterprise.offerings.map((offering) => (
                  <li key={offering} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                    <span className="text-sm text-slate-700">{offering}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {enterprise.features.map((feature, i) => (
                <div
                  key={feature.title}
                  className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient text-sm font-bold text-white">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-brand-dark">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
