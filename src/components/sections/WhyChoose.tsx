import {
  Layers,
  Zap,
  ShieldCheck,
  Code2,
  Headphones,
  TrendingUp,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const reasons = [
  {
    icon: Layers,
    title: "One Unified Platform",
    description:
      "Manage Bulk SMS, WhatsApp, Voice and Cloud Telephony from a single communication platform instead of juggling multiple vendors.",
  },
  {
    icon: Code2,
    title: "Developer-Friendly APIs",
    description:
      "Clean, well-documented REST APIs let your team integrate messaging and voice into any application quickly.",
  },
  {
    icon: ShieldCheck,
    title: "Compliant & Secure",
    description:
      "DLT-ready SMS routing and the official WhatsApp Business API keep your communication trusted and compliant.",
  },
  {
    icon: Zap,
    title: "Built for Scale",
    description:
      "Send high volumes of messages and calls reliably, whether you are a growing startup or a large enterprise.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Our team helps you onboard, integrate and get the most out of every communication channel.",
  },
  {
    icon: TrendingUp,
    title: "Actionable Insights",
    description:
      "Track delivery, engagement and call performance so you can continuously improve your campaigns.",
  },
];

export default function WhyChoose() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Why TRUST CONNECT"
          title="Why businesses choose TRUST CONNECT"
          description="We combine multi-channel communication, reliable delivery and real support to help your business connect with customers the right way."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-3xl border border-slate-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient-soft text-brand-purple transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-brand-dark">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
