import type { Metadata } from "next";
import {
  Target,
  Eye,
  Heart,
  Users,
  Rocket,
  ShieldCheck,
  Handshake,
  Lightbulb,
} from "lucide-react";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import CTASection from "@/components/sections/CTASection";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about TRUST CONNECT — a business communication and telecom solutions provider helping startups, enterprises and agencies connect with their customers.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Reliability",
    description:
      "We focus on dependable delivery so your messages and calls reach customers when it matters.",
  },
  {
    icon: Handshake,
    title: "Trust",
    description:
      "Transparent, compliant communication is at the heart of everything we build.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We bring modern CPaaS capabilities to businesses of every size.",
  },
  {
    icon: Users,
    title: "Customer First",
    description:
      "Your goals guide our solutions — we succeed when your communication works.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Connecting businesses with their customers"
        description="TRUST CONNECT is a business communication and telecom solutions provider helping startups, enterprises and agencies communicate smarter across every channel."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Intro */}
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="mb-3 inline-flex items-center rounded-full border border-brand-purple/15 bg-brand-purple/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-purple">
                Who We Are
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                A business communication platform built for growth
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600">
                <p>
                  TRUST CONNECT provides business communication and telecom
                  solutions to startups, enterprises, agencies and businesses. We
                  bring Bulk SMS, WhatsApp Business API, Voice API and Cloud
                  Telephony together into one reliable platform.
                </p>
                <p>
                  Our mission is simple: help businesses connect with their
                  customers through smarter, more reliable communication. From a
                  single OTP to large-scale omnichannel campaigns, we give teams
                  the tools and support to communicate with confidence.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              {[
                { icon: Rocket, label: "For startups to enterprises" },
                { icon: Users, label: "Agencies & businesses" },
                { icon: ShieldCheck, label: "Compliant communication" },
                { icon: Heart, label: "Customer-first support" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="mt-4 text-sm font-semibold text-brand-dark">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="bg-brand-light py-20 sm:py-24">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[2rem] bg-brand-dark p-8 text-white shadow-card sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient">
                <Target className="h-6 w-6 text-white" />
              </span>
              <h3 className="mt-6 text-2xl font-bold">Our Mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                To empower businesses with reliable, scalable and compliant
                communication solutions that help them connect with every
                customer, on every channel, at every stage of their journey.
              </p>
            </div>
            <div className="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-card sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient-soft text-brand-purple">
                <Eye className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-2xl font-bold text-brand-dark">
                Our Vision
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                To be a trusted business communication technology partner that
                businesses rely on to power every conversation — making smarter
                communication accessible to organisations of all sizes.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our Values"
            title="The principles that guide us"
          />
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group rounded-3xl border border-slate-100 bg-white p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient-soft text-brand-purple transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-brand-dark">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* What we do */}
      <section className="bg-brand-light py-20 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="What We Do"
            title="Our communication solutions"
            description="Everything your business needs to reach customers across messaging, voice and cloud telephony."
          />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.slug}
                  className="flex items-start gap-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-brand-dark">
                      {service.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {service.tagline}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
