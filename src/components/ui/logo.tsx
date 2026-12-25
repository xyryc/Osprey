import Link from "next/link";
import { site } from "@/lib/site";

/** The mark: an osprey in flight, seen from the front, on a rounded tile. */
export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 28 28"
      className={`block shrink-0 ${className ?? ""}`}
    >
      <rect width="28" height="28" rx="8" fill="#181A1F" />
      <path
        fill="#D6F35C"
        d="M3.4 13.6C5.2 9.7 7.6 7.9 10.6 8.3c1.5.2 2.6 1 3.4 2.3.8-1.3 1.9-2.1 3.4-2.3 3-.4 5.4 1.4 7.2 5.3-2.6-1.2-4.700-.8-6.300 1.100L14 21.200l-4.300-6.500c-1.600-1.900-3.700-2.300-6.300-1.100Z"
      />
    </svg>
  );
}

export function Logo({ uppercase = false }: { uppercase?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
      <LogoMark />
      <span className="type-heading-m whitespace-pre text-ink">
        {uppercase ? site.wordmark : site.name}
      </span>
    </Link>
  );
}
