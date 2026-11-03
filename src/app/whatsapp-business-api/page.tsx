import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { getServiceBySlug } from "@/lib/services";

const service = getServiceBySlug("whatsapp-business-api")!;

export const metadata: Metadata = {
  title: service.name,
  description: service.summary,
};

export default function WhatsAppBusinessApiPage() {
  return <ServicePageTemplate service={service} />;
}
