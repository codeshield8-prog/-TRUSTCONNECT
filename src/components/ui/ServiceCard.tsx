import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/services";

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <Link
      href={service.href}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-purple/20 hover:shadow-card-hover"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-gradient-soft opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

      <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-md transition-transform duration-300 group-hover:scale-110">
        <Icon className="h-7 w-7" />
      </span>

      <h3 className="relative mt-6 text-xl font-bold text-brand-dark">
        {service.name}
      </h3>
      <p className="relative mt-3 flex-1 text-sm leading-relaxed text-slate-600">
        {service.summary}
      </p>

      <ul className="relative mt-5 space-y-2">
        {service.offerings.slice(0, 3).map((item) => (
          <li
            key={item}
            className="flex items-center gap-2 text-sm text-slate-500"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
            {item}
          </li>
        ))}
      </ul>

      <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-purple">
        Learn more
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
