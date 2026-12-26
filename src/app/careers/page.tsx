import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Sparkles } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { careers } from "@/data/site-content";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Careers in AI, Cybersecurity & Engineering",
  description:
    "Join Good As Gold Cyber Technologies Inc. Explore remote and global engineering careers across AI & LLM systems, cybersecurity, full-stack software, and data platforms.",
  path: "/careers",
  keywords: [
    "AI engineer jobs",
    "cybersecurity analyst careers",
    "remote full-stack developer jobs",
    "data platform engineer jobs",
    "Good As Gold careers",
  ],
});

const careersSchemas = [
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Careers", path: "/careers" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Careers at ${SITE_NAME}`,
    url: `${SITE_URL}/careers`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: careers.map((role, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${role.title} (${role.type} — ${role.location})`,
        url: `${SITE_URL}/contact?role=${encodeURIComponent(role.title)}`,
      })),
    },
  },
];

export default function CareersPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={careersSchemas} />

      <PageHeader
        eyebrow="Careers"
        title="BUILD WHAT'S NEXT."
        description="We are building a technology organization focused on AI, cybersecurity, software engineering, data, and cloud transformation."
      />

      <Reveal3D priority className="mt-14">
        <div className="rounded-[28px] border border-white/10 bg-[#090d12] p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#d7b57a]">
                Join us
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold text-white">
                Shape what comes next.
              </h2>
            </div>
            <a
              href="#open-roles"
              className="btn-gold-3d inline-flex items-center gap-2 rounded-full bg-[#d7b57a] px-5 py-3 text-sm font-semibold text-[#0a0b0d]"
            >
              View Open Roles <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </Reveal3D>

      <section id="open-roles" aria-labelledby="open-roles-heading" className="mt-12 scroll-mt-24">
        <h2 id="open-roles-heading" className="sr-only">
          Open career opportunities
        </h2>
        <div className="grid gap-6">
        {careers.map(({ title, type, location }, index) => (
          <Reveal3D key={title} priority={index < 2} delay={index * 70}>
            <TiltCard
              maxTilt={5}
              className="panel-surface flex flex-col gap-4 rounded-[24px] border border-white/10 p-6 hover:border-[#d7b57a]/55 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="depth-1 relative z-10 flex items-start gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#d7b57a]/35 bg-[#d7b57a]/10 text-[#f4d79b]">
                  <BriefcaseBusiness size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{title}</h3>
                  <div className="mt-2 flex flex-wrap gap-3 text-sm text-stone-300">
                    <span>{type}</span>
                    <span className="text-[#d7b57a]">•</span>
                    <span>{location}</span>
                  </div>
                </div>
              </div>
              <Link
                href={`/contact?role=${encodeURIComponent(title)}`}
                aria-label={`Apply for ${title}`}
                className="depth-1 relative z-10 inline-flex items-center gap-2 text-sm font-semibold text-[#f4d79b] transition-colors hover:text-white"
              >
                Apply Now <ArrowRight size={16} />
              </Link>
            </TiltCard>
          </Reveal3D>
        ))}
        </div>
      </section>

      <Reveal3D className="mt-16">
        <div className="rounded-[28px] border border-white/10 bg-[#0d1217] p-8">
          <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d7b57a]/35 bg-[#d7b57a]/10 text-[#f4d79b]">
            <Sparkles size={20} />
          </div>
          <h2 className="text-2xl font-semibold text-white">
            We are building for the next era of digital business.
          </h2>
          <p className="mt-4 max-w-3xl text-stone-300">
            Our teams work across AI, cybersecurity, software engineering, data, and cloud to solve real business challenges with technical depth and strategic thinking.
          </p>
        </div>
      </Reveal3D>
    </main>
  );
}
