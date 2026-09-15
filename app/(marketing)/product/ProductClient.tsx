"use client";

import React from "react";
import Link from "next/link";
import { Text } from "@/components/ui/Text";
import { ArrowRight, Database, Activity, Share2 } from "lucide-react";
import { RevealOnScroll } from "@/components/layout/RevealOnScroll";
import { IconCard } from "@/components/ui/IconCard";
import { getPublicIndustries } from "@/lib/industries";

const ARCHITECTURE_LAYERS = [
  {
    id: "layer-1",
    title: "The data foundation",
    icon: Database,
    desc: "One operating record for sales, inventory, warehouse, and finance events. Less reconciliation. Fewer arguments.",
    features: ["Shared transaction record", "Role-level audit trail", "GSTR-1 validation"],
  },
  {
    id: "layer-2",
    title: "Operational handoffs",
    icon: Share2,
    desc: "A quote can check stock, a pick list can trigger billing, and finance can see the source movement.",
    features: ["Cross-module rules", "Exception queues", "Event-driven workflows"],
  },
  {
    id: "layer-3",
    title: "Executive intelligence",
    icon: Activity,
    desc: "Owner dashboards read posted work, not exported files. Every number can be drilled back to the source action.",
    features: ["Margin movement", "Stock aging", "Cash visibility"],
  },
];

const WORKFLOW_EXAMPLES = [
  {
    title: "Low-stock reorder",
    body: "Posted inventory crosses the reorder point. A low-stock task opens in the exception queue instead of waiting for someone to notice it in a sheet.",
  },
  {
    title: "Stalled purchase approval",
    body: "A purchase request that sits past its amount, category, or role rule is queued with an owner and a next action, not lost in chat.",
  },
  {
    title: "Delayed dispatch",
    body: "When dispatch does not close on time, the order lands in a dispatch exception queue so warehouse and finance share the same stalled record.",
  },
];

export function ProductClient() {
  const industries = getPublicIndustries();

  return (
    <RevealOnScroll>
      <div className="flex flex-col gap-14 md:gap-20">
      <div className="grid auto-rows-fr gap-8 py-10 md:grid-cols-3 md:items-stretch md:py-28">
        {ARCHITECTURE_LAYERS.map((layer) => (
          <IconCard
            key={layer.id}
            variant="card"
            icon={layer.icon}
            label={layer.title}
            labelClassName="text-lg"
            description={layer.desc}
            className="reveal-item p-8 md:p-10"
          >
            <ul className="mt-auto shrink-0 space-y-3 border-t border-border pt-7">
              {layer.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs font-semibold text-foreground">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue" /> {f}
                </li>
              ))}
            </ul>
          </IconCard>
        ))}
      </div>

      <section
        id="workflow-automation"
        aria-labelledby="product-workflow-heading"
        className="reveal-item float-card mx-auto w-full max-w-5xl scroll-mt-24 overflow-hidden md:scroll-mt-44"
      >
        <div className="grid md:grid-cols-12 md:items-stretch">
          <div className="flex flex-col justify-center gap-4 p-8 md:col-span-5 md:p-10 lg:p-12">
            <Text
              id="product-workflow-heading"
              variant="heading-2"
              as="h2"
              className="text-balance text-xl font-semibold tracking-tight text-foreground md:text-2xl"
            >
              Rules that fire from posted work
            </Text>
            <div className="max-w-prose space-y-3">
              <Text variant="body-sm" className="leading-relaxed text-muted">
                Workflow automation in Zoveto is not a side tool. It is rules sitting on the operating record. When a
                posted event happens, the next handoff, alert, or exception queue updates without someone copying the
                state into a chat.
              </Text>
              <Text variant="body-sm" className="leading-relaxed text-muted">
                A quote can check stock before it is promised. A pick list can trigger billing once dispatch closes.
                Finance reads the same source movement.
              </Text>
              <Text variant="body-sm" className="leading-relaxed text-muted">
                Work that falls outside a rule does not vanish. It lands in an exception queue with an owner, a status,
                a timestamp, and a next action.
              </Text>
            </div>
          </div>

          <div className="flex flex-col bg-surface/60 p-6 sm:p-8 md:col-span-7 md:p-10">
            <p className="mb-4 shrink-0 text-xs font-semibold uppercase tracking-wide text-muted-2">
              What actually fires
            </p>
            <ul className="grid flex-1 auto-rows-fr grid-cols-1 gap-3">
              {WORKFLOW_EXAMPLES.map((example) => (
                <li
                  key={example.title}
                  className="flex h-full flex-col rounded-xl border border-border bg-card p-4 shadow-sm"
                >
                  <p className="text-sm font-semibold text-foreground">{example.title}</p>
                  <p className="mt-1 flex-1 text-xs leading-relaxed text-muted">{example.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="product-industry-heading"
        className="reveal-item float-card mx-auto w-full max-w-5xl overflow-hidden"
      >
        <div className="grid md:grid-cols-12 md:items-stretch">
          <div className="flex flex-col justify-center gap-4 p-8 md:col-span-5 md:p-10 lg:p-12">
            <Text variant="label-uppercase" className="text-muted-2">
              By industry
            </Text>
            <Text
              id="product-industry-heading"
              variant="heading-2"
              as="h2"
              className="text-balance text-xl font-semibold tracking-tight text-foreground md:text-2xl"
            >
              Operational landings for how you actually run
            </Text>
            <Text variant="body-sm" className="max-w-prose leading-relaxed text-muted">
              Deep-dive pages for manufacturing, distribution, spare parts trading, and warehousing, same product
              record, written for each operating context.
            </Text>
          </div>

          <div className="flex flex-col bg-surface/60 p-6 sm:p-8 md:col-span-7 md:p-10">
            <p className="mb-4 shrink-0 text-xs font-semibold uppercase tracking-wide text-muted-2">Jump to a vertical</p>
            <nav
              aria-label="Industry pages"
              className="grid flex-1 auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4"
            >
              {industries.map((ind) => {
                const Icon = ind.icon;
                return (
                  <Link
                    key={ind.slug}
                    href={`/industries/${ind.slug}`}
                    className="group flex h-full min-h-[5.5rem] flex-col gap-3 rounded-xl border border-border bg-card p-4 text-left shadow-sm transition-[border-color,box-shadow,background-color] duration-200 hover:border-teal/35 hover:shadow-hover sm:min-h-0 sm:flex-row sm:items-stretch sm:gap-4 sm:p-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-teal/20 bg-teal-dim sm:mt-0.5">
                      <Icon className="h-5 w-5 stroke-[1.5] text-teal" aria-hidden />
                    </div>
                    <div className="flex min-h-0 min-w-0 flex-1 flex-col">
                      <div className="text-sm font-semibold text-foreground transition-colors group-hover:text-teal">
                        {ind.name}
                      </div>
                      <p className="mt-1 line-clamp-3 flex-1 text-xs leading-relaxed text-muted">{ind.headline}</p>
                    </div>
                    <ArrowRight
                      className="mt-1 h-4 w-4 shrink-0 self-end text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-teal sm:mt-0 sm:self-center"
                      aria-hidden
                    />
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </section>
      </div>
    </RevealOnScroll>
  );
}
