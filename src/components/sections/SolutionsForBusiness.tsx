import { CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const solutions = [
  "Multi-channel customer engagement across SMS, WhatsApp and Voice",
  "Automated notifications for orders, payments and reminders",
  "Secure OTP and verification for sign-ups and transactions",
  "Marketing campaigns that reach customers where they are",
  "Cloud-based phone systems with virtual and toll-free numbers",
  "Custom CPaaS integrations built around your workflows",
];

export default function SolutionsForBusiness() {
  return (
    <section className="bg-brand-light py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-24 w-24 rounded-3xl bg-brand-orange/10" />
            <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-3xl bg-brand-purple/10" />
            <div className="relative rounded-[2rem] bg-brand-dark p-8 shadow-card sm:p-10">
              <h3 className="text-2xl font-bold text-white">
                Communication solutions for every business
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Whether you are a startup sending your first OTP or an enterprise
                running omnichannel campaigns, TRUST CONNECT scales with you. We
                help you connect with customers reliably across every channel.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { value: "SMS", label: "Promotional & OTP" },
                  { value: "WhatsApp", label: "Business API" },
                  { value: "Voice", label: "IVR & Calls" },
                  { value: "Cloud", label: "Telephony" },
                ].map((item) => (
                  <div
                    key={item.value}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <p className="text-lg font-bold text-brand-orange">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <span className="mb-3 inline-flex items-center rounded-full border border-brand-purple/15 bg-brand-purple/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-purple">
              For Your Business
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
              Built to solve real communication challenges
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Replace scattered tools with one reliable platform. From the first
              message to full-scale automation, we give you everything needed to
              communicate with confidence.
            </p>

            <ul className="mt-8 space-y-4">
              {solutions.map((solution) => (
                <li key={solution} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                  <span className="text-sm text-slate-700">{solution}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Button href="/contact" size="lg">
                Talk to Our Experts
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
