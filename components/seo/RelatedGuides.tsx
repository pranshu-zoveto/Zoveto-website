import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { GuideLink } from "@/lib/seo-internal-links";

/** Server-rendered contextual links to landing, industry and tool pages (internal linking). */
export function RelatedGuides({
  title = "Related guides",
  links,
  className = "",
}: {
  title?: string;
  links: readonly GuideLink[];
  className?: string;
}) {
  if (links.length === 0) return null;
  return (
    <nav aria-label={title} className={`rounded-2xl border border-border bg-card px-6 py-6 ${className}`}>
      <h2 className="mb-4 text-base font-semibold tracking-tight text-foreground">{title}</h2>
      <ul className="grid gap-2 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="group inline-flex items-start gap-2 text-sm font-medium text-blue hover:underline"
            >
              <ArrowRight size={14} className="mt-[3px] shrink-0 transition-transform group-hover:translate-x-0.5" />
              <span>{l.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
