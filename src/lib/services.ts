import type { LucideIcon } from "lucide-react";
import {
  MessageSquare,
  MessageCircle,
  Phone,
  Cloud,
  ShieldCheck,
  Network,
} from "lucide-react";

export interface ServiceFeature {
  title: string;
  description: string;
}

export interface Service {
  slug: string;
  href: string;
  icon: LucideIcon;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  heroHeadline: string;
  heroSubtitle: string;
  offerings: string[];
  features: ServiceFeature[];
  benefits: string[];
  useCases: string[];
}

export const services: Service[] = [
  {
    slug: "bulk-sms",
    href: "/bulk-sms",
    icon: MessageSquare,
    name: "Bulk SMS Services",
    shortName: "Bulk SMS",
    tagline: "Reach customers instantly at scale",
    summary:
      "Promotional, transactional and OTP SMS with DLT-ready routing and a developer-friendly SMS API for high-volume messaging.",
    heroHeadline: "Bulk SMS that reaches every customer, every time",
    heroSubtitle:
      "Send promotional campaigns, transactional alerts and OTPs at scale with DLT-compliant routing and a simple SMS API built for businesses.",
    offerings: [
      "Promotional SMS",
      "Transactional SMS",
      "OTP SMS",
      "DLT SMS Solutions",
      "Bulk Messaging",
      "SMS API Integration",
    ],
    features: [
      {
        title: "Promotional & Transactional SMS",
        description:
          "Run marketing campaigns and send critical transactional alerts through dedicated, purpose-built routes.",
      },
      {
        title: "DLT-Ready Compliance",
        description:
          "Manage sender IDs, templates and consent in line with DLT requirements for trusted, compliant delivery.",
      },
      {
        title: "SMS API Integration",
        description:
          "Trigger messages directly from your application or CRM with clean, well-documented REST APIs.",
      },
      {
        title: "Bulk Messaging at Scale",
        description:
          "Upload contact lists and dispatch personalised messages to thousands of recipients in a single campaign.",
      },
    ],
    benefits: [
      "High-volume delivery for campaigns and alerts",
      "Personalised messaging with dynamic fields",
      "Detailed delivery insights for every message",
      "Simple integration with your existing stack",
    ],
    useCases: [
      "Marketing offers and promotions",
      "Order and delivery notifications",
      "OTP and login verification",
      "Appointment and payment reminders",
    ],
  },
  {
    slug: "whatsapp-business-api",
    href: "/whatsapp-business-api",
    icon: MessageCircle,
    name: "WhatsApp Business API",
    shortName: "WhatsApp Business API",
    tagline: "Conversations that convert",
    summary:
      "Official WhatsApp Business API for marketing campaigns, automated notifications, chatbots and customer support on the world's most popular messaging app.",
    heroHeadline: "Engage customers on WhatsApp Business API",
    heroSubtitle:
      "Run campaigns, automate notifications and support customers in real time with the official WhatsApp Business API and intelligent automation.",
    offerings: [
      "Official WhatsApp Business API Integration",
      "WhatsApp Marketing Campaigns",
      "Automated WhatsApp Notifications",
      "WhatsApp Chatbot Integration",
      "WhatsApp Customer Support",
      "WhatsApp API Automation",
    ],
    features: [
      {
        title: "Official API Integration",
        description:
          "Connect through the official WhatsApp Business API for reliable, policy-compliant messaging.",
      },
      {
        title: "Marketing Campaigns",
        description:
          "Design rich template campaigns with images, buttons and call-to-actions that drive engagement.",
      },
      {
        title: "Chatbot & Automation",
        description:
          "Automate FAQs, lead capture and notifications with chatbot flows that work around the clock.",
      },
      {
        title: "Customer Support Inbox",
        description:
          "Handle conversations from a shared inbox so your team can respond quickly and consistently.",
      },
    ],
    benefits: [
      "Reach customers on the app they use daily",
      "Higher open and response rates than email",
      "Automated notifications for every journey stage",
      "Two-way conversations that build trust",
    ],
    useCases: [
      "Abandoned cart and re-engagement campaigns",
      "Order updates and shipping notifications",
      "Automated FAQ and lead qualification",
      "Post-sale support and feedback",
    ],
  },
  {
    slug: "voice-api",
    href: "/voice-api",
    icon: Phone,
    name: "Voice API Solutions",
    shortName: "Voice API",
    tagline: "Automated voice at scale",
    summary:
      "Programmable voice calls, IVR, voice broadcasting and missed call services to automate how your business talks to customers.",
    heroHeadline: "Programmable Voice API for automated calling",
    heroSubtitle:
      "Place automated calls, build IVR menus, broadcast voice messages and capture leads with missed call services — all from one Voice API.",
    offerings: [
      "Voice Call API",
      "Automated Voice Calls",
      "IVR Solutions",
      "Voice Broadcasting",
      "Missed Call Services",
    ],
    features: [
      {
        title: "Voice Call API",
        description:
          "Initiate and manage outbound and inbound calls programmatically from your application.",
      },
      {
        title: "IVR Solutions",
        description:
          "Guide callers with multi-level interactive voice menus that route them to the right destination.",
      },
      {
        title: "Voice Broadcasting",
        description:
          "Deliver a recorded voice message to thousands of recipients in a single automated campaign.",
      },
      {
        title: "Missed Call Services",
        description:
          "Capture leads, verify users and run opt-ins with automated missed call number flows.",
      },
    ],
    benefits: [
      "Automate repetitive outbound calling",
      "Guide and route callers with smart IVR",
      "Scale voice campaigns without a call team",
      "Track every call with detailed reporting",
    ],
    useCases: [
      "OTP and alerts over voice",
      "Lead generation via missed calls",
      "Surveys and feedback campaigns",
      "Payment and renewal reminders",
    ],
  },
  {
    slug: "cloud-telephony",
    href: "/cloud-telephony",
    icon: Cloud,
    name: "Cloud Telephony",
    shortName: "Cloud Telephony",
    tagline: "Your phone system, in the cloud",
    summary:
      "Virtual numbers, toll-free numbers, cloud call center and IVR with call tracking and management — no hardware required.",
    heroHeadline: "Cloud Telephony for modern businesses",
    heroSubtitle:
      "Run your entire phone system in the cloud with virtual numbers, toll-free lines, IVR, call tracking and a cloud call center.",
    offerings: [
      "Virtual Numbers",
      "Toll-Free Numbers",
      "Cloud Call Center",
      "Interactive Voice Response (IVR)",
      "Call Tracking",
      "Call Management Solutions",
    ],
    features: [
      {
        title: "Virtual & Toll-Free Numbers",
        description:
          "Get local virtual numbers and toll-free lines that present a professional, trusted presence.",
      },
      {
        title: "Cloud Call Center",
        description:
          "Equip your team with a browser-based call center — no hardware or on-premise PBX needed.",
      },
      {
        title: "Interactive Voice Response",
        description:
          "Welcome and route callers automatically with configurable multi-level IVR menus.",
      },
      {
        title: "Call Tracking & Management",
        description:
          "Monitor call volumes, record conversations and measure campaign performance in one place.",
      },
    ],
    benefits: [
      "No hardware or on-premise setup",
      "Scale lines up or down on demand",
      "Professional presence with toll-free numbers",
      "Complete visibility into every call",
    ],
    useCases: [
      "Distributed and remote support teams",
      "Marketing campaign call tracking",
      "Sales teams that need click-to-call",
      "Customer service with IVR routing",
    ],
  },
  {
    slug: "otp-services",
    href: "/otp-services",
    icon: ShieldCheck,
    name: "OTP & Verification Services",
    shortName: "OTP Services",
    tagline: "Secure every login and transaction",
    summary:
      "One-time passwords over SMS, WhatsApp and Voice for secure, reliable user verification across every channel.",
    heroHeadline: "OTP & Verification across every channel",
    heroSubtitle:
      "Verify users and secure transactions with one-time passwords delivered over SMS, WhatsApp and Voice from a single integration.",
    offerings: [
      "SMS OTP",
      "WhatsApp OTP",
      "Voice OTP",
      "Secure User Verification",
    ],
    features: [
      {
        title: "SMS OTP",
        description:
          "Deliver one-time passwords over SMS with priority routing for fast, reliable verification.",
      },
      {
        title: "WhatsApp OTP",
        description:
          "Send verification codes on WhatsApp for a seamless, familiar user experience.",
      },
      {
        title: "Voice OTP",
        description:
          "Reach users with a voice call fallback when SMS or data delivery is not available.",
      },
      {
        title: "Secure User Verification",
        description:
          "Protect sign-ups, logins and transactions with multi-channel verification flows.",
      },
    ],
    benefits: [
      "Multi-channel fallback for higher success",
      "Reduce fraud and fake sign-ups",
      "Fast delivery with priority routing",
      "One integration for SMS, WhatsApp and Voice",
    ],
    useCases: [
      "Account sign-up and login verification",
      "Transaction and payment confirmation",
      "Two-factor authentication (2FA)",
      "Password reset and account recovery",
    ],
  },
  {
    slug: "enterprise-communication",
    href: "/services#enterprise",
    icon: Network,
    name: "Enterprise Communication Solutions",
    shortName: "Enterprise Solutions",
    tagline: "Unified communication for enterprises",
    summary:
      "CPaaS solutions, API integration, enterprise messaging and communication automation tailored to your business workflows.",
    heroHeadline: "Enterprise Communication Solutions",
    heroSubtitle:
      "Bring messaging, voice and automation together with CPaaS solutions and custom integrations built for enterprise scale.",
    offerings: [
      "CPaaS Solutions",
      "API Integration",
      "Enterprise Messaging",
      "Communication Automation",
      "Custom Business Communication Solutions",
    ],
    features: [
      {
        title: "CPaaS Solutions",
        description:
          "Combine SMS, WhatsApp and Voice into a single communications platform for your products.",
      },
      {
        title: "API Integration",
        description:
          "Integrate communication channels directly into your CRM, apps and internal tools.",
      },
      {
        title: "Enterprise Messaging",
        description:
          "Coordinate high-volume, multi-channel messaging across teams and geographies.",
      },
      {
        title: "Communication Automation",
        description:
          "Automate customer journeys with triggered messages across the channels that matter.",
      },
    ],
    benefits: [
      "One platform for every channel",
      "Custom workflows for your business",
      "Scalable from startup to enterprise",
      "Deep integration with your systems",
    ],
    useCases: [
      "Omnichannel customer engagement",
      "Automated lifecycle messaging",
      "Internal alerts and notifications",
      "Custom communication products",
    ],
  },
];

export const getServiceBySlug = (slug: string) =>
  services.find((service) => service.slug === slug);

// Services that have their own dedicated page in the navigation.
export const pageServices = services.filter(
  (service) => service.slug !== "enterprise-communication",
);
