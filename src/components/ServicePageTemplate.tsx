import { ArrowRight, CheckCircle2, Sparkles, Target } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/sections/CTASection";
import { pageServices, type Service } from "@/lib/services";
import { siteConfig, whatsappLink } from "@/lib/site";

export default function ServicePageTemplate({ service }: { service: Service }) {
  const Icon = service.icon;
  const related = pageServices.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow={service.tagline}
        title={service.heroHeadline}
        description={service.heroSubtitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.shortName },
        ]}
      />

      {/* Intro + offerings */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid items-start gap-14 lg:grid-cols-2">
            <div>
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-card">
                <Icon className="h-8 w-8" />
              </span>
              <h2 className="mt-6 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                {service.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {service.summary}
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button href="/contact" size="lg">
                  Send Enquiry
                  <ArrowRight className="h-5 w-5" />
                </Button>
                <Button
                  href={whatsappLink(
                    `Hi TRUST CONNECT, I'm interested in your ${service.name}.`,
                  )}
                  variant="outline"
                  size="lg"
                  external
                >
                  WhatsApp Us
                </Button>
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-100 bg-brand-light p-8 shadow-sm sm:p-10">
              <h3 className="flex items-center gap-2 text-lg font-bold text-brand-dark">
                <Sparkles className="h-5 w-5 text-brand-orange" />
                What we offer
              </h3>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {service.offerings.map((offering) => (
                  <li
                    key={offering}
                    className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-purple" />
                    <span className="text-sm font-medium text-slate-700">
                      {offering}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="bg-brand-light py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Features"
            title={`Key features of our ${service.shortName}`}
            description="Powerful capabilities designed to help your business communicate smarter and faster."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {service.features.map((feature, i) => (
              <div
                key={feature.title}
                className="group flex gap-5 rounded-3xl border border-slate-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-sm font-bold text-white">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-brand-dark">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Benefits + use cases */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="rounded-[2rem] bg-brand-dark p-8 text-white shadow-card sm:p-10">
              <h3 className="flex items-center gap-2 text-2xl font-bold">
                <Sparkles className="h-6 w-6 text-brand-orange" />
                Benefits
              </h3>
              <ul className="mt-7 space-y-4">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                    <span className="text-sm text-slate-200">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-card sm:p-10">
              <h3 className="flex items-center gap-2 text-2xl font-bold text-brand-dark">
                <Target className="h-6 w-6 text-brand-purple" />
                Popular use cases
              </h3>
              <ul className="mt-7 space-y-4">
                {service.useCases.map((useCase) => (
                  <li key={useCase} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-gradient" />
                    <span className="text-sm text-slate-700">{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Related services */}
      <section className="bg-brand-light py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Explore More"
            title="Related communication solutions"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => {
              const RIcon = s.icon;
              return (
                <a
                  key={s.slug}
                  href={s.href}
                  className="group flex flex-col rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient-soft text-brand-purple transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                    <RIcon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-brand-dark">
                    {s.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {s.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-purple">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              );
            })}
          </div>
        </Container>
      </section>

      <CTASection
        title={`Get started with ${service.shortName}`}
        description={`Talk to our experts about ${service.name}. Call ${siteConfig.phone} or send us an enquiry and we'll help you get set up.`}
      />
    </>
  );
}
