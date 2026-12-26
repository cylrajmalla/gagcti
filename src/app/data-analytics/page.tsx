import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, Database, LineChart, SearchCheck, Sparkles } from "lucide-react";

import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { RelatedLinks } from "@/components/related-links";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { dataCapabilityDetails, dataFaqs, dataRelatedLinks } from "@/data/page-content";
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";

const pageTitle = "Data Engineering & Analytics Services | Good As Gold";
const pageDescription =
  "Data engineering and analytics services: reliable pipelines, data platform modernization, dashboards, and AI-powered insights for faster decisions.";

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/data-analytics",
  absoluteTitle: true,
  keywords: [
    "data engineering services",
    "data analytics services",
    "data platform modernization",
    "business intelligence dashboards",
    "AI-powered insights",
  ],
});

const capabilities = [
  {
    title: "Data strategy",
    description: "Align data architecture with decision-making, product goals, and operational needs.",
    icon: BarChart3,
  },
  {
    title: "Analytics & dashboards",
    description: "Turn fragmented data into consistent, useful insights and reporting systems.",
    icon: LineChart,
  },
  {
    title: "Data engineering",
    description: "Create reliable pipelines and scalable models for modern business operations.",
    icon: Database,
  },
  {
    title: "AI-powered insights",
    description: "Combine historical data, model intelligence, and automation to improve decisions.",
    icon: Sparkles,
  },
];

const dataSchemas = [
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Data & Analytics", path: "/data-analytics" },
  ]),
  buildServiceSchema({
    name: "Data Engineering & Analytics Services",
    serviceType: "Data Engineering & Analytics Consulting",
    description: pageDescription,
    path: "/data-analytics",
    capabilities: dataCapabilityDetails.map((capability) => capability.title),
  }),
  buildFaqPageSchema(dataFaqs, "/data-analytics"),
];

const signalLayers = [
  { name: "Ingestion & Pipelines", value: 94 },
  { name: "Warehouse Modeling", value: 88 },
  { name: "Governance & Quality", value: 91 },
  { name: "Executive BI Telemetry", value: 86 },
  { name: "Predictive AI Signals", value: 79 },
];

export default function DataAnalyticsPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={dataSchemas} />

      <PageHeader
        eyebrow="Data & Analytics"
        title="Data Engineering & Analytics for Faster Decisions"
        description="We turn complex data into clear, strategic advantage through engineering, analytics, dashboards, and AI-enabled insight delivery."
      />

      <Reveal3D className="mt-10 max-w-4xl space-y-5 text-base leading-7 text-stone-300">
        <p>
          Good As Gold provides data engineering and analytics services for organizations that need
          reliable pipelines, modern data platforms, dashboards, and AI-assisted insights. The work
          starts with the decisions the business needs to make, then builds the ingestion, modeling,
          quality, and reporting layers required to support those decisions without reconciling
          conflicting extracts.
        </p>
        <p>
          Data programs succeed when engineering and analytics stay connected. A dashboard is only as
          useful as the pipeline and definitions behind it. We design platforms that product,
          operations, and leadership teams can trust, and that later AI work can use without
          inventing a second source of truth.
        </p>
      </Reveal3D>

      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {capabilities.map(({ title, description, icon: Icon }, index) => (
          <Reveal3D key={title} priority={index < 2} delay={index * 70} className="h-full">
            <TiltCard
              maxTilt={8}
              className="panel-surface h-full rounded-[24px] border border-white/10 p-6 hover:border-[#d7b57a]/55"
            >
              <div className="depth-2 mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d7b57a]/35 bg-[#d7b57a]/10 text-[#f4d79b]">
                <Icon size={20} />
              </div>
              <h2 className="depth-1 relative z-10 text-xl font-semibold text-white">{title}</h2>
              <p className="depth-1 relative z-10 mt-4 text-sm leading-7 text-stone-300">
                {description}
              </p>
            </TiltCard>
          </Reveal3D>
        ))}
      </div>

      <section className="mt-20" aria-labelledby="data-capabilities-heading">
        <Reveal3D>
          <h2
            id="data-capabilities-heading"
            className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Data engineering and analytics capabilities
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-stone-300">
            These capabilities usually appear together. Strategy sets the questions; engineering
            makes the data reliable; dashboards and AI insights put the result in front of the people
            who act on it.
          </p>
        </Reveal3D>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {dataCapabilityDetails.map((capability, index) => (
            <Reveal3D key={capability.title} delay={(index % 3) * 70} className="h-full">
              <TiltCard
                maxTilt={7}
                className="panel-surface h-full rounded-[24px] border border-white/10 p-6 hover:border-[#d7b57a]/55"
              >
                <h3 className="depth-1 relative z-10 text-xl font-semibold text-white">
                  {capability.title}
                </h3>
                <p className="depth-1 relative z-10 mt-4 text-sm leading-7 text-stone-300">
                  {capability.description}
                </p>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>
      </section>

      <div className="mt-16 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <Reveal3D>
          <div className="rounded-[28px] border border-white/10 bg-[#090d12] p-8">
            <h2 className="font-display text-3xl font-semibold text-white">
              From raw information to strategic output.
            </h2>
            <ul className="mt-8 space-y-4 text-stone-200">
              {[
                "Data platform modernization and integration",
                "Dashboards and performance monitoring",
                "AI-enhanced analytics and recommendations",
                "Operational intelligence for leadership and teams",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <SearchCheck className="mt-1 shrink-0 text-[#f4d79b]" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal3D>

        <Reveal3D delay={120}>
          <TiltCard maxTilt={6} className="panel-surface rounded-[28px] border border-white/10 p-6">
            <div className="depth-1 relative z-10 rounded-[22px] border border-white/10 bg-[#0d1217] p-5">
              <div className="mb-4 flex items-center justify-between text-stone-300">
                <span>Operational signal architecture</span>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#f4d79b]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#f4d79b]" />
                  Live
                </span>
              </div>
              <div className="space-y-4">
                {signalLayers.map(({ name, value }) => (
                  <div key={name}>
                    <div className="mb-2 flex justify-between text-xs uppercase tracking-[0.14em] text-stone-400">
                      <span>{name}</span>
                      <span>{value}%</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#d7b57a] to-[#f4d79b]"
                        style={{ width: `${value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>
        </Reveal3D>
      </div>

      <section className="mt-20" aria-labelledby="data-engagement-heading">
        <Reveal3D>
          <div className="rounded-[28px] border border-white/10 bg-[#090d12] p-8">
            <h2 id="data-engagement-heading" className="font-display text-3xl font-semibold text-white">
              Delivery and engagement
            </h2>
            <div className="mt-6 space-y-4 text-base leading-7 text-stone-300">
              <p>
                Data engagements often begin with a platform or reporting assessment: sources,
                current pipelines, metric definitions, and the decisions that are currently slow or
                disputed. Delivery then proceeds in increments, such as a trusted operational
                dataset, a leadership dashboard, or a modernization of a warehouse that other teams
                already depend on.
              </p>
              <p>
                We can deliver the platform as a project, provide a dedicated data team, or add
                specialists through{" "}
                <Link
                  href="/staff-augmentation"
                  className="text-[#f4d79b] underline-offset-4 hover:underline"
                >
                  staff augmentation
                </Link>
                . Data work frequently supports{" "}
                <Link href="/ai-solutions" className="text-[#f4d79b] underline-offset-4 hover:underline">
                  AI solutions
                </Link>
                ,{" "}
                <Link
                  href="/software-engineering"
                  className="text-[#f4d79b] underline-offset-4 hover:underline"
                >
                  software products
                </Link>
                , and{" "}
                <Link href="/cybersecurity" className="text-[#f4d79b] underline-offset-4 hover:underline">
                  security programs
                </Link>
                . Industry examples are on our{" "}
                <Link href="/industries" className="text-[#f4d79b] underline-offset-4 hover:underline">
                  industries
                </Link>{" "}
                page.
              </p>
            </div>
          </div>
        </Reveal3D>
      </section>

      <RelatedLinks
        id="data-related"
        title="Related services and industries"
        description="Trusted data platforms support AI, software, security, and the sectors that depend on operational reporting."
        links={dataRelatedLinks}
      />

      <FaqSection
        title="Data engineering and analytics questions"
        description="Common questions about modernization, dashboard trust, and when AI belongs in analytics."
        faqs={dataFaqs}
      />

      <Reveal3D className="mt-16 flex justify-center">
        <Link
          href="/contact?service=Data+%26+Analytics"
          className="btn-gold-3d inline-flex items-center gap-2 rounded-full bg-[#d7b57a] px-6 py-3 text-sm font-semibold text-[#0a0b0d]"
        >
          Unlock Data Potential <ArrowRight size={16} />
        </Link>
      </Reveal3D>
    </main>
  );
}
