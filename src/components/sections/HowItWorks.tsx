import { PlugZap, Settings2, Send, BarChart3 } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  {
    icon: PlugZap,
    title: "Connect",
    description:
      "Share your requirements and get onboarded to the channels your business needs — SMS, WhatsApp, Voice or Cloud Telephony.",
  },
  {
    icon: Settings2,
    title: "Configure",
    description:
      "Set up sender IDs, templates, numbers and automation flows with guidance from our team.",
  },
  {
    icon: Send,
    title: "Communicate",
    description:
      "Trigger messages and calls from your app via API, or run campaigns directly from the platform.",
  },
  {
    icon: BarChart3,
    title: "Optimise",
    description:
      "Track delivery and engagement, then refine your communication for better results over time.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="How our platform works"
          description="Get started in four simple steps and start connecting with your customers across every channel."
        />

        <div className="relative mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-brand-purple/20 to-transparent lg:block" />
          {steps.map(({ icon: Icon, title, description }, i) => (
            <div key={title} className="relative text-center">
              <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-card ring-1 ring-slate-100">
                <Icon className="h-7 w-7 text-brand-purple" />
                <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-brand-gradient text-xs font-bold text-white">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-bold text-brand-dark">{title}</h3>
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
