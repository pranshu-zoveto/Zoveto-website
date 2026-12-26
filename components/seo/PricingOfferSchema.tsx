import { buildPublicPricingOffers, publicOfferPriceRange } from "@/lib/pricing-offer-schema";
import { siteUrl } from "@/lib/site";

/**
 * Offer / AggregateOffer JSON-LD for the pricing page (list prices in INR).
 */
export function PricingOfferSchema() {
  const base = siteUrl();
  const offers = buildPublicPricingOffers(`${base}/pricing`);
  const { lowPrice, highPrice } = publicOfferPriceRange(offers);

  const schema = {
    "@context": "https://schema.org",
    "@type": "AggregateOffer",
    url: `${base}/pricing`,
    name: "Zoveto subscription plans",
    priceCurrency: "INR",
    lowPrice,
    highPrice,
    offerCount: String(offers.length),
    offers,
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}
