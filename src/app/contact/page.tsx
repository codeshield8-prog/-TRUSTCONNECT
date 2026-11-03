import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import Container from "@/components/ui/Container";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import ContactForm from "@/components/ContactForm";
import { siteConfig, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with TRUST CONNECT. Call +91 8826031870, email trustconnect984@gmail.com, or send us an enquiry about our business communication solutions.",
};

const mapsEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  "Kundan Mansion, Asaf Ali Road, Turkman Gate, New Delhi 110002",
)}&output=embed`;

const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Kundan Mansion, Asaf Ali Road, Turkman Gate, New Delhi 110002",
)}`;

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    value: siteConfig.phone,
    href: siteConfig.phoneHref,
    cta: "Tap to call",
  },
  {
    icon: Mail,
    title: "Email Us",
    value: siteConfig.email,
    href: siteConfig.emailHref,
    cta: "Send an email",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: siteConfig.phone,
    href: whatsappLink(),
    cta: "Chat with us",
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Let's talk about your communication needs"
        description="Have a question or ready to get started? Reach out and our team will help you choose the right business communication solution."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      {/* Quick contact cards */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {contactCards.map(({ icon: Icon, title, value, href, cta, external }) => (
              <a
                key={title}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex flex-col items-start rounded-3xl border border-slate-100 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-brand-gradient p-3 text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-brand-dark">
                  {title}
                </h3>
                <p className="mt-1.5 break-all text-sm text-slate-600">{value}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-purple">
                  {cta}
                </span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* Form + info */}
      <section className="pb-20 sm:pb-24">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            <div className="lg:col-span-2">
              <div className="rounded-[2rem] bg-brand-dark p-8 text-white shadow-card sm:p-9">
                <h3 className="text-2xl font-bold">Contact Information</h3>
                <p className="mt-2 text-sm text-slate-300">
                  Reach us through any of the channels below.
                </p>

                <ul className="mt-8 space-y-6">
                  <li className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-brand-orange">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">Address</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">
                        {siteConfig.address.full}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-brand-orange">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">Phone</p>
                      <a
                        href={siteConfig.phoneHref}
                        className="mt-1 block text-sm text-slate-300 transition-colors hover:text-brand-orange"
                      >
                        {siteConfig.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-brand-orange">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">Email</p>
                      <a
                        href={siteConfig.emailHref}
                        className="mt-1 block break-all text-sm text-slate-300 transition-colors hover:text-brand-orange"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-brand-orange">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Business Hours
                      </p>
                      <p className="mt-1 text-sm text-slate-300">
                        Monday – Saturday, 10:00 AM – 7:00 PM IST
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-8 flex flex-col gap-3">
                  <Button href={siteConfig.phoneHref} variant="secondary" size="md">
                    <Phone className="h-4 w-4" />
                    Call Now
                  </Button>
                  <Button href={whatsappLink()} variant="white" size="md" external>
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Us
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Map */}
      <section className="pb-20 sm:pb-24">
        <Container>
          <div className="overflow-hidden rounded-[2rem] border border-slate-100 shadow-card">
            <div className="flex flex-col items-start justify-between gap-3 bg-white px-6 py-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <MapPin className="h-6 w-6 text-brand-orange" />
                <div>
                  <p className="text-sm font-bold text-brand-dark">
                    Visit our office
                  </p>
                  <p className="text-xs text-slate-500">
                    {siteConfig.address.full}
                  </p>
                </div>
              </div>
              <Button href={mapsLink} variant="outline" size="sm" external>
                Open in Google Maps
              </Button>
            </div>
            <iframe
              title={`${siteConfig.name} office location on Google Maps`}
              src={mapsEmbedSrc}
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Container>
      </section>
    </>
  );
}
