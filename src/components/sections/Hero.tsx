import {
  ArrowRight,
  MessageSquare,
  MessageCircle,
  Phone,
  Cloud,
  ShieldCheck,
  Headphones,
} from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

const floatingChannels = [
  { icon: MessageSquare, label: "Bulk SMS", pos: "left-0 top-6" },
  { icon: MessageCircle, label: "WhatsApp API", pos: "right-2 top-24" },
  { icon: Phone, label: "Voice API", pos: "left-6 bottom-10" },
  { icon: Cloud, label: "Cloud Telephony", pos: "right-0 bottom-0" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-dark pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-purple/40 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-brand-orange/20 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="animate-fade-up text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-orange">
              <span className="h-2 w-2 rounded-full bg-brand-orange" />
              {siteConfig.tagline}
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Powering Business Communication.{" "}
              <span className="bg-gradient-to-r from-brand-orange to-brand-orange-light bg-clip-text text-transparent">
                Connecting Every Conversation.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg lg:mx-0">
              Deliver smarter communication with Bulk SMS, WhatsApp Business API,
              Voice API and Cloud Telephony solutions.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <Button href="/services" size="lg">
                Explore Our Services
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button href="/contact" variant="white" size="lg">
                <Headphones className="h-5 w-5" />
                Talk to Our Experts
              </Button>
            </div>

            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 text-center lg:mx-0 lg:text-left">
              {[
                { icon: MessageCircle, label: "Multi-channel" },
                { icon: ShieldCheck, label: "DLT-ready" },
                { icon: Cloud, label: "CPaaS platform" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center lg:items-start">
                  <Icon className="h-6 w-6 text-brand-orange" />
                  <dt className="mt-2 text-sm font-semibold text-white">
                    {label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Visual */}
          <div className="relative mx-auto hidden h-[460px] w-full max-w-md lg:block">
            <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gradient opacity-90 blur-2xl" />
            <div className="absolute left-1/2 top-1/2 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[2rem] bg-white/10 backdrop-blur-xl ring-1 ring-white/20">
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-brand-gradient shadow-glow">
                <Headphones className="h-11 w-11 text-white" />
              </div>
            </div>

            {floatingChannels.map(({ icon: Icon, label, pos }, i) => (
              <div
                key={label}
                className={`absolute ${pos} flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl animate-float`}
                style={{ animationDelay: `${i * 0.8}s` }}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-white">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
