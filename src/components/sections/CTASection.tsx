import { Phone, MessageCircle } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { siteConfig, whatsappLink } from "@/lib/site";

interface CTASectionProps {
  title?: string;
  description?: string;
}

export default function CTASection({
  title = "Ready to power your business communication?",
  description = "Talk to our experts about Bulk SMS, WhatsApp Business API, Voice API and Cloud Telephony. Let's build the right communication stack for your business.",
}: CTASectionProps) {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-dark px-6 py-16 text-center shadow-card sm:px-16">
          <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-brand-purple/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-brand-orange/30 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {description}
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href={siteConfig.phoneHref} variant="secondary" size="lg">
                <Phone className="h-5 w-5" />
                Call Now
              </Button>
              <Button href={whatsappLink()} variant="white" size="lg" external>
                <MessageCircle className="h-5 w-5" />
                WhatsApp Us
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
