"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site";

export default function FloatingActions() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-3"
    >
      <span className="hidden rounded-full bg-brand-dark px-4 py-2 text-sm font-semibold text-white shadow-lg sm:block sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100">
        WhatsApp Us
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]" />
        <MessageCircle className="relative h-7 w-7" fill="currentColor" />
        <span className="sr-only">Chat on WhatsApp with {siteConfig.name}</span>
      </span>
    </a>
  );
}
