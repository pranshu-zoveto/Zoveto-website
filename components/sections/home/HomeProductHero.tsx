import Link from "next/link";
import { HOME_CONTAINER } from "@/lib/home-layout";
import { EARLY_ACCESS_CTA_HREF, EARLY_ACCESS_CTA_LABEL } from "@/lib/marketing-cta";
import { ProductMediaStage, type ProductMediaSource } from "./ProductMediaStage";

type HomeProductHeroProps = {
  media: ProductMediaSource;
};

export function HomeProductHero({ media }: HomeProductHeroProps) {
  return (
    <section
      aria-labelledby="product-demo-heading"
      className="scroll-mt-[56px] pt-[4.75rem] pb-12 md:pb-16 lg:scroll-mt-[60px] lg:pt-24"
    >
      <div className={HOME_CONTAINER}>
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
          OS for distributors, traders &amp; manufacturers around the world
        </p>
        <h1
          id="product-demo-heading"
          className="max-w-[20ch] text-balance text-[clamp(2.5rem,9vw,3.25rem)] font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
        >
          Where system becomes one.
        </h1>
        <p className="mt-5 max-w-[60ch] text-pretty text-base font-medium leading-relaxed text-muted sm:text-lg">
          Inventory, warehouse, sales, GST billing, finance and HR on one operating record, with Zovi, your AI on
          WhatsApp, so stock, orders and books match without the Excel chase.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href={EARLY_ACCESS_CTA_HREF}
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-blue px-6 text-[15px] font-semibold text-white transition hover:bg-blue/90"
          >
            {EARLY_ACCESS_CTA_LABEL}
          </Link>
          <Link
            href="/contact#demo"
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-border bg-white px-6 text-[15px] font-semibold text-foreground transition hover:bg-surface"
          >
            Book a 20-minute demo
          </Link>
          <span className="text-sm text-muted-2 sm:ml-2">15-day free trial · Founder-led onboarding</span>
        </div>
        <p id="product-explore-label" className="mt-10 hidden text-sm font-medium text-muted-2 sm:mt-12 sm:block">
          Explore the product: click a tab to switch module.
        </p>
        <div className="mt-4">
          <ProductMediaStage source={media} />
        </div>
      </div>
    </section>
  );
}
