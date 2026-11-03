import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
  showTagline?: boolean;
}

export default function Logo({
  variant = "dark",
  className,
  showTagline = false,
}: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-3", className)}
      aria-label={`${siteConfig.name} home`}
    >
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-105">
        <Image
          src="/logo.webp"
          alt={`${siteConfig.name} logo`}
          width={44}
          height={44}
          className="h-9 w-9 object-contain"
          priority
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-lg font-extrabold tracking-tight",
            variant === "light" ? "text-white" : "text-brand-dark",
          )}
        >
          TRUST<span className="text-brand-orange"> CONNECT</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-0.5 text-[11px] font-medium",
              variant === "light" ? "text-white/60" : "text-slate-500",
            )}
          >
            {siteConfig.tagline}
          </span>
        )}
      </span>
    </Link>
  );
}
