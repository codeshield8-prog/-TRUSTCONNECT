import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import LegalContent, { type LegalSection } from "@/components/LegalContent";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the TRUST CONNECT Privacy Policy to understand how we collect, use and protect your information.",
};

const sections: LegalSection[] = [
  {
    heading: "1. Introduction",
    paragraphs: [
      `This Privacy Policy explains how ${siteConfig.name} ("we", "us" or "our") collects, uses and protects the information you provide when you visit our website or enquire about our business communication services. By using our website, you agree to the practices described in this policy.`,
    ],
  },
  {
    heading: "2. Information We Collect",
    paragraphs: [
      "We may collect the following information when you interact with our website or contact us:",
    ],
    list: [
      "Contact details such as your name, email address and phone number.",
      "Company or business information you choose to share.",
      "The content of enquiries or messages you send to us.",
      "Basic technical information such as browser type and device, collected to improve your experience.",
    ],
  },
  {
    heading: "3. How We Use Your Information",
    paragraphs: ["We use the information we collect to:"],
    list: [
      "Respond to your enquiries and provide the information you request.",
      "Communicate with you about our services.",
      "Improve our website, services and customer experience.",
      "Comply with legal and regulatory obligations.",
    ],
  },
  {
    heading: "4. Information Sharing",
    paragraphs: [
      "We do not sell your personal information. We may share information only where necessary to provide our services, comply with the law, or protect our rights. Any third parties we work with are expected to handle your information responsibly.",
    ],
  },
  {
    heading: "5. Data Security",
    paragraphs: [
      "We take reasonable measures to protect the information you share with us. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    heading: "6. Your Choices",
    paragraphs: [
      "You may contact us at any time to request access to, correction of, or deletion of the personal information you have shared with us. You can also choose not to provide certain information, although this may limit our ability to respond to your enquiry.",
    ],
  },
  {
    heading: "7. Cookies",
    paragraphs: [
      "Our website may use essential cookies and similar technologies to ensure the site functions correctly and to understand how it is used. You can control cookies through your browser settings.",
    ],
  },
  {
    heading: "8. Changes to This Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.",
    ],
  },
  {
    heading: "9. Contact Us",
    paragraphs: [
      `If you have any questions about this Privacy Policy, please contact us at ${siteConfig.email} or ${siteConfig.phone}. Our office is located at ${siteConfig.address.full}`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="Your privacy matters to us. This policy explains how we handle your information."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <LegalContent updated="3 November 2026" sections={sections} />
    </>
  );
}
