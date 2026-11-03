"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export interface FaqItem {
  question: string;
  answer: string;
}

const defaultFaqs: FaqItem[] = [
  {
    question: "What services does TRUST CONNECT provide?",
    answer:
      "We provide business communication and telecom solutions including Bulk SMS, WhatsApp Business API, Voice API, Cloud Telephony, and OTP & verification services for startups, enterprises and agencies.",
  },
  {
    question: "Can I integrate these channels with my own application?",
    answer:
      "Yes. Our SMS, WhatsApp and Voice services are available through developer-friendly APIs so you can trigger messages and calls directly from your website, app or CRM.",
  },
  {
    question: "Is your SMS service DLT compliant?",
    answer:
      "We offer DLT-ready SMS solutions and help you manage sender IDs, templates and consent so your messaging stays compliant with regulatory requirements.",
  },
  {
    question: "Do you support the official WhatsApp Business API?",
    answer:
      "Yes. We help businesses integrate the official WhatsApp Business API for marketing campaigns, automated notifications, chatbots and customer support.",
  },
  {
    question: "Which businesses can use TRUST CONNECT?",
    answer:
      "Our platform is built for businesses of all sizes — from startups sending their first OTP to enterprises running omnichannel communication campaigns across industries.",
  },
  {
    question: "How do I get started?",
    answer:
      "Reach out through our contact form, call us or message us on WhatsApp. Our team will understand your requirements and help you get onboarded to the right channels.",
  },
];

export default function FAQ({
  faqs = defaultFaqs,
  eyebrow = "FAQ",
  title = "Frequently asked questions",
  description = "Everything you need to know about TRUST CONNECT and our communication solutions.",
}: {
  faqs?: FaqItem[];
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-brand-light py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold text-brand-dark">
                    {faq.question}
                  </span>
                  <Plus
                    className={cn(
                      "h-5 w-5 shrink-0 text-brand-purple transition-transform duration-300",
                      isOpen && "rotate-45",
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300 ease-in-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
