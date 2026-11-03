import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import LegalContent, { type LegalSection } from "@/components/LegalContent";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the TRUST CONNECT Terms & Conditions governing the use of our website and business communication services.",
};

const sections: LegalSection[] = [
  {
    heading: "1. Acceptance of Terms",
    paragraphs: [
      `By accessing and using the ${siteConfig.name} website, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please do not use our website.`,
    ],
  },
  {
    heading: "2. Our Services",
    paragraphs: [
      "TRUST CONNECT provides business communication and telecom solutions, including Bulk SMS, WhatsApp Business API, Voice API, Cloud Telephony and OTP & verification services. The information on this website is provided to help you understand our offerings and does not constitute a binding contract until a separate agreement is entered into.",
    ],
  },
  {
    heading: "3. Use of the Website",
    paragraphs: ["When using our website, you agree to:"],
    list: [
      "Use the website only for lawful purposes.",
      "Provide accurate information when submitting enquiries.",
      "Not attempt to disrupt or interfere with the website's operation.",
      "Not use the website in any way that could harm TRUST CONNECT or other users.",
    ],
  },
  {
    heading: "4. Intellectual Property",
    paragraphs: [
      "All content on this website, including text, graphics, logos and branding, is the property of TRUST CONNECT and is protected by applicable intellectual property laws. You may not reproduce, distribute or use our content without prior written permission.",
    ],
  },
  {
    heading: "5. Service Enquiries",
    paragraphs: [
      "Enquiries submitted through our website are used to understand your requirements and respond to you. Submitting an enquiry does not create any obligation on either party until the scope, pricing and terms of a service are agreed separately.",
    ],
  },
  {
    heading: "6. Third-Party Services",
    paragraphs: [
      "Our solutions may involve third-party platforms and communication channels. Your use of such channels may also be subject to the terms and policies of those third parties. You are responsible for ensuring your use of our services complies with applicable regulations.",
    ],
  },
  {
    heading: "7. Limitation of Liability",
    paragraphs: [
      "To the extent permitted by law, TRUST CONNECT shall not be liable for any indirect, incidental or consequential damages arising from the use of our website. The website is provided on an 'as is' basis without warranties of any kind.",
    ],
  },
  {
    heading: "8. Compliance",
    paragraphs: [
      "Customers are responsible for ensuring that their communication campaigns comply with all applicable laws and regulations, including obtaining valid consent from recipients where required.",
    ],
  },
  {
    heading: "9. Changes to These Terms",
    paragraphs: [
      "We may revise these Terms & Conditions at any time. Updates will be posted on this page with a revised date, and your continued use of the website constitutes acceptance of the updated terms.",
    ],
  },
  {
    heading: "10. Contact Us",
    paragraphs: [
      `For any questions about these Terms & Conditions, please contact us at ${siteConfig.email} or ${siteConfig.phone}. Our office is located at ${siteConfig.address.full}`,
    ],
  },
];

export default function TermsConditionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Please review these terms carefully before using our website and services."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />
      <LegalContent updated="3 November 2026" sections={sections} />
    </>
  );
}
