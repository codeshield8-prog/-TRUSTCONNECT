import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";
import { getServiceBySlug } from "@/lib/services";

const service = getServiceBySlug("cloud-telephony")!;

export const metadata: Metadata = {
  title: service.name,
  description: service.summary,
};

export default function CloudTelephonyPage() {
  return <ServicePageTemplate service={service} />;
}
