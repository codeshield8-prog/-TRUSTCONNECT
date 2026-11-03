import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { navLinks, siteConfig } from "@/lib/site";
import { pageServices } from "@/lib/services";

const socialIcons = {
  LinkedIn: Linkedin,
  Twitter: Twitter,
  Facebook: Facebook,
  Instagram: Instagram,
} as const;

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-dark text-slate-300">
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-brand-purple/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-brand-orange/20 blur-3xl" />

      <Container className="relative py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white">
                <Image
                  src="/logo.webp"
                  alt={`${siteConfig.name} logo`}
                  width={48}
                  height={48}
                  className="h-10 w-10 object-contain"
                />
              </span>
              <span className="text-xl font-extrabold text-white">
                TRUST<span className="text-brand-orange"> CONNECT</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              {siteConfig.name} delivers smarter business communication with Bulk
              SMS, WhatsApp Business API, Voice API and Cloud Telephony solutions
              for startups, enterprises and agencies.
            </p>
            <div className="mt-6 flex gap-3">
              {Object.entries(socialIcons).map(([label, Icon]) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-slate-300 transition-all hover:bg-brand-gradient hover:text-white"
                >
                  <Icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-brand-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {pageServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="text-slate-400 transition-colors hover:text-brand-orange"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Get in Touch
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-start gap-3 text-slate-400 transition-colors hover:text-brand-orange"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.emailHref}
                  className="flex items-start gap-3 break-all text-slate-400 transition-colors hover:text-brand-orange"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                <span>{siteConfig.address.full}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-brand-orange">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-brand-orange">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
