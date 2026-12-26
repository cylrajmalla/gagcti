import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { industryDetails } from "@/data/page-content";
import { industries } from "@/data/site-content";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

const pageTitle = "FinTech, Healthcare & SaaS Tech Solutions | Good As Gold";
const pageDescription =
  "Technology solutions for FinTech, healthcare, SaaS, e-commerce, logistics, manufacturing, and more, built with security and AI at the core.";

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/industries",
  absoluteTitle: true,
  keywords: [
    "FinTech technology solutions",
    "healthcare technology engineering",
    "SaaS product engineering",
    "industry technology solutions",
  ],
});

const industryIcons = Object.fromEntries(industries.map((industry) => [industry.title, industry.icon]));

const industriesSchemas = [
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE_NAME} Industries Served`,
    itemListElement: industryDetails.map((industry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: industry.title,
      description: industry.description,
      url: `${SITE_URL}${industry.href.split("#")[0]}`,
    })),
  },
];

export default function IndustriesPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={industriesSchemas} />

      <PageHeader
        eyebrow="Industries"
        title="Technology Solutions for FinTech, Healthcare, SaaS & More"
        description="We help organizations in complex sectors modernize securely, reduce operational friction, and deliver strategic technology outcomes."
      />

      <Reveal3D className="mt-10 max-w-4xl text-base leading-7 text-stone-300">
        <p>
          Good As Gold works with organizations whose technology has to be reliable, secure, and
          useful in day-to-day operations. The sectors below share a need for careful engineering,
          but the constraints differ. Each card describes the typical challenge and the capabilities
          we apply, with a link to the most relevant service and a contact path that carries the
          industry context.
        </p>
      </Reveal3D>

      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {industryDetails.map((industry, index) => {
          const Icon = industryIcons[industry.title];
          return (
            <Reveal3D key={industry.title} priority={index < 3} delay={(index % 3) * 60} className="h-full">
              <TiltCard
                maxTilt={8}
                className="group flex h-full flex-col rounded-[24px] border border-white/10 bg-[#0d1218] p-6 hover:-translate-y-1 hover:border-[#d7b57a]/60"
              >
                {Icon ? (
                  <div className="depth-2 mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#d7b57a]/35 bg-[#d7b57a]/10 text-[#f4d79b] transition-transform duration-300 group-hover:scale-110">
                    <Icon size={18} />
                  </div>
                ) : null}
                <h2 className="depth-1 relative z-10 text-xl font-semibold text-white">{industry.title}</h2>
                <p className="depth-1 relative z-10 mt-3 flex-1 text-sm leading-7 text-stone-300">
                  {industry.description}
                </p>
                <div className="depth-1 relative z-10 mt-5 flex flex-col gap-3">
                  <Link
                    href={industry.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#f4d79b] transition-colors group-hover:text-white"
                  >
                    {industry.linkLabel} <ArrowRight size={16} />
                  </Link>
                  <Link
                    href={industry.contactHref}
                    className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-300 transition-colors hover:text-[#f4d79b]"
                  >
                    Discuss {industry.title} <ArrowRight size={14} />
                  </Link>
                </div>
              </TiltCard>
            </Reveal3D>
          );
        })}
      </div>

      <Reveal3D className="mt-16">
        <div className="rounded-[28px] border border-white/10 bg-[#090d12] p-8">
          <h2 className="font-display text-3xl font-semibold text-white">
            Capabilities that travel across sectors
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-stone-300">
            Most industry programs combine more than one service. Explore{" "}
            <Link href="/ai-solutions" className="text-[#f4d79b] underline-offset-4 hover:underline">
              AI solutions
            </Link>
            ,{" "}
            <Link href="/cybersecurity" className="text-[#f4d79b] underline-offset-4 hover:underline">
              cybersecurity
            </Link>
            ,{" "}
            <Link
              href="/software-engineering"
              className="text-[#f4d79b] underline-offset-4 hover:underline"
            >
              software engineering
            </Link>
            ,{" "}
            <Link href="/data-analytics" className="text-[#f4d79b] underline-offset-4 hover:underline">
              data and analytics
            </Link>
            , and{" "}
            <Link
              href="/staff-augmentation"
              className="text-[#f4d79b] underline-offset-4 hover:underline"
            >
              staff augmentation
            </Link>
            , or start from the full{" "}
            <Link href="/services" className="text-[#f4d79b] underline-offset-4 hover:underline">
              services
            </Link>{" "}
            overview.
          </p>
        </div>
      </Reveal3D>
    </main>
  );
}
