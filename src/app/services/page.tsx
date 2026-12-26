import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { engagementModels, serviceSummaries } from "@/data/page-content";
import { services } from "@/data/site-content";
import { buildBreadcrumbSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

const pageTitle = "AI, Security, Software & Data Services | Good As Gold";
const pageDescription =
  "Explore AI and LLM development, cybersecurity, custom software engineering, data and analytics, IT staff augmentation, and digital transformation services.";

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/services",
  absoluteTitle: true,
  keywords: [
    "AI and LLM development services",
    "cybersecurity services",
    "custom software engineering",
    "data and analytics services",
    "IT staff augmentation services",
  ],
});

const servicesSchemas = [
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]),
  buildServiceSchema({
    name: "Technology Services: AI, Cybersecurity, Software & Data",
    serviceType: "Technology Consulting & Engineering",
    description: pageDescription,
    path: "/services",
    capabilities: services.map((service) => service.title),
  }),
];

export default function ServicesPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={servicesSchemas} />

      <PageHeader
        eyebrow="Services"
        title="Technology Services: AI, Cybersecurity, Software & Data"
        description="From AI strategy and software delivery to cybersecurity and digital transformation, we help organizations move from ambition to operational reality."
      />

      <Reveal3D className="mt-10 max-w-4xl text-base leading-7 text-stone-300">
        <p>
          Good As Gold delivers technology services that organizations can take into production: AI
          and LLM development, cybersecurity, custom software engineering, data and analytics, IT
          staff augmentation, and digital transformation through legacy modernization. Each service
          has a dedicated page with capabilities, delivery approach, and answers to common questions.
          Sector context is on our{" "}
          <Link href="/industries" className="text-[#f4d79b] underline-offset-4 hover:underline">
            industries
          </Link>{" "}
          page, and regional delivery is described on{" "}
          <Link href="/global-presence" className="text-[#f4d79b] underline-offset-4 hover:underline">
            Global Presence
          </Link>
          .
        </p>
      </Reveal3D>

      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map(({ title, href, icon: Icon }, index) => (
          <Reveal3D key={title} priority={index < 3} delay={(index % 3) * 80} className="h-full">
            <TiltCard
              maxTilt={8}
              className="group panel-surface flex h-full flex-col rounded-[24px] border border-white/10 p-6 hover:-translate-y-1 hover:border-[#d7b57a]/60 hover:shadow-[0_25px_80px_rgba(215,181,122,0.12)]"
            >
              <div className="depth-2 mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d7b57a]/35 bg-[#d7b57a]/10 text-[#f4d79b] transition-transform duration-300 group-hover:scale-110">
                <Icon size={22} />
              </div>
              <h2 className="depth-1 relative z-10 text-2xl font-semibold text-white">{title}</h2>
              <p className="depth-1 relative z-10 mt-4 flex-1 text-sm leading-7 text-stone-300">
                {serviceSummaries[href] ?? ""}
              </p>
              <Link
                href={href}
                aria-label={`Explore ${title}`}
                className="depth-1 relative z-10 mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#f4d79b] transition-colors group-hover:text-white"
              >
                Explore Service <ArrowRight size={16} />
              </Link>
            </TiltCard>
          </Reveal3D>
        ))}
      </div>

      <section className="mt-20" aria-labelledby="engagement-models-heading">
        <Reveal3D>
          <h2
            id="engagement-models-heading"
            className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Engagement models
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-stone-300">
            Services can be delivered as a scoped project, a dedicated team, or staff augmentation.
            The right model depends on how much ownership you want to keep and how long the work will
            continue.{" "}
            <Link
              href="/staff-augmentation"
              className="text-[#f4d79b] underline-offset-4 hover:underline"
            >
              IT staff augmentation
            </Link>{" "}
            is available when your internal team needs additional specialists.
          </p>
        </Reveal3D>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {engagementModels.map((model, index) => (
            <Reveal3D key={model.title} delay={index * 70} className="h-full">
              <TiltCard
                maxTilt={7}
                className="panel-surface h-full rounded-[24px] border border-white/10 p-6 hover:border-[#d7b57a]/55"
              >
                <h3 className="depth-1 relative z-10 text-xl font-semibold text-white">{model.title}</h3>
                <p className="depth-1 relative z-10 mt-4 text-sm leading-7 text-stone-300">
                  {model.description}
                </p>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>
      </section>

      <Reveal3D className="mt-16">
        <div className="rounded-[28px] border border-white/10 bg-[#090d12] p-8">
          <h2 className="font-display text-3xl font-semibold text-white">
            Built for the sectors you operate in
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-stone-300">
            Technology services land differently in FinTech, healthcare, SaaS, logistics,
            manufacturing, and other complex environments. Review how we align capabilities to those
            sectors, then start a conversation about the outcome you need.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/industries"
              className="btn-gold-3d inline-flex items-center gap-2 rounded-full bg-[#d7b57a] px-5 py-3 text-sm font-semibold text-[#0a0b0d]"
            >
              View industries <ArrowRight size={16} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/4 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#d7b57a]/60 hover:text-[#f4d79b]"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </Reveal3D>
    </main>
  );
}
