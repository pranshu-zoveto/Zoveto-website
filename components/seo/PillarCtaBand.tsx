import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { PILLAR_DEMO_HREF, PILLAR_PRICING_HREF, PILLAR_TRIAL_HREF } from "@/lib/pillar-pages";

type Props = {
  heading: string;
  body: string;
};

export function PillarCtaBand({ heading, body }: Props) {
  return (
    <section
      className="mt-14 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6 md:p-8"
      aria-labelledby="pillar-cta-heading"
    >
      <Text variant="heading-1" as="h2" id="pillar-cta-heading" className="mb-3 text-xl text-foreground md:text-2xl">
        {heading}
      </Text>
      <Text variant="body-base" as="p" className="mb-6 text-pretty text-muted leading-relaxed">
        {body}
      </Text>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Link href={PILLAR_TRIAL_HREF}>
          <Button variant="primary" size="lg" className="w-full sm:w-auto">
            Start your 14-day trial
          </Button>
        </Link>
        <Link href={PILLAR_DEMO_HREF}>
          <Button variant="outline" size="lg" className="w-full sm:w-auto">
            Book a founder-led demo
          </Button>
        </Link>
        <Link href={PILLAR_PRICING_HREF} className="self-center text-sm font-medium text-blue underline-offset-2 hover:underline">
          See plans
        </Link>
      </div>
    </section>
  );
}
