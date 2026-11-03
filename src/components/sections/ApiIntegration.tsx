import { Terminal, CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

const apiBenefits = [
  "RESTful APIs for SMS, WhatsApp and Voice",
  "Simple authentication and clear documentation",
  "Trigger communication from any app or CRM",
  "Automate notifications and workflows end to end",
];

export default function ApiIntegration() {
  return (
    <section className="bg-brand-dark py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="mb-3 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-orange">
              API Integration
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Integrate communication into your products
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Add messaging and voice to your applications with developer-friendly
              APIs. Connect TRUST CONNECT to your website, app or CRM and automate
              every conversation.
            </p>

            <ul className="mt-8 space-y-4">
              {apiBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                  <span className="text-sm text-slate-200">{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Button href="/contact" variant="secondary" size="lg">
                Request API Access
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-[2rem] bg-brand-gradient opacity-20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0F0B1C] shadow-card">
              <div className="flex items-center gap-2 border-b border-white/5 px-5 py-4">
                <span className="h-3 w-3 rounded-full bg-red-400/70" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
                <span className="h-3 w-3 rounded-full bg-green-400/70" />
                <span className="ml-3 flex items-center gap-2 text-xs font-medium text-slate-400">
                  <Terminal className="h-4 w-4" />
                  send-sms.sh
                </span>
              </div>
              <pre className="overflow-x-auto p-5 text-[13px] leading-relaxed">
                <code className="text-slate-300">
                  <span className="text-brand-orange">curl</span> -X POST
                  https://api.trustconnect/v1/sms \{"\n"}
                  {"  "}-H{" "}
                  <span className="text-green-400">
                    &quot;Authorization: Bearer YOUR_API_KEY&quot;
                  </span>{" "}
                  \{"\n"}
                  {"  "}-H{" "}
                  <span className="text-green-400">
                    &quot;Content-Type: application/json&quot;
                  </span>{" "}
                  \{"\n"}
                  {"  "}-d{" "}
                  <span className="text-sky-300">
                    &apos;&#123;{"\n"}
                    {"      "}&quot;to&quot;: &quot;+91XXXXXXXXXX&quot;,{"\n"}
                    {"      "}&quot;sender&quot;: &quot;TRSTCN&quot;,{"\n"}
                    {"      "}&quot;message&quot;: &quot;Your OTP is 4821&quot;
                    {"\n"}
                    {"    "}&#125;&apos;
                  </span>
                </code>
              </pre>
            </div>
            <p className="mt-3 text-center text-xs text-slate-500">
              Illustrative example. API endpoints are provided on onboarding.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
