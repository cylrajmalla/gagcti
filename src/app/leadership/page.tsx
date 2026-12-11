import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { leadership } from "@/data/site-content";
import { buildBreadcrumbSchema, buildPageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Leadership Team",
  description:
    "Meet Founder & CEO Sahil Raj Malla, CTO Bigyan Pandey, and the executive leadership team guiding AI, cybersecurity, and engineering at Good As Gold Cyber Technologies Inc.",
  path: "/leadership",
  keywords: [
    "Sahil Raj Malla",
    "Bigyan Pandey",
    "Good As Gold leadership team",
    "cybersecurity executive team",
    "AI technology leadership",
  ],
});

const leadershipSchemas = [
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Leadership", path: "/leadership" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE_NAME} Executive Leadership`,
    itemListElement: leadership.map((person, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Person",
        ...(index === 0 ? { "@id": `${SITE_URL}/#founder` } : {}),
        name: person.name,
        jobTitle: person.role,
        description: person.bio,
        url: `${SITE_URL}/leadership`,
        ...(person.photo ? { image: `${SITE_URL}${person.photo}` } : {}),
        worksFor: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    })),
  },
];

export default function LeadershipPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={leadershipSchemas} />

      <PageHeader
        eyebrow="Leadership"
        title="People building what is next."
        description="Good As Gold is guided by people who bring together technical ambition, thoughtful strategy, and a long-term commitment to secure digital progress."
      />

      <section className="mt-14" aria-labelledby="leadership-team">
        <Reveal3D priority className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d7b57a]">
              Leadership team
            </p>
            <h2
              id="leadership-team"
              className="font-display mt-3 text-3xl font-semibold text-white sm:text-4xl"
            >
              The people behind the mission.
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#f4d79b] transition-colors hover:text-white"
          >
            Connect with leadership <ArrowRight size={16} />
          </Link>
        </Reveal3D>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {leadership.map((person, index) => (
            <Reveal3D key={person.name} priority={index < 3} delay={(index % 3) * 80} className="h-full">
              <TiltCard
                as="article"
                maxTilt={7}
                className="group panel-surface flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 hover:border-[#d7b57a]/55 hover:shadow-[0_28px_80px_rgba(215,181,122,0.12)]"
              >
                <div className="scene-3d relative flex min-h-[272px] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,_rgba(215,181,122,0.22),transparent_48%),linear-gradient(145deg,#151c23,#090d12)] p-8">
                  <div
                    className="animate-pulse-halo pointer-events-none absolute h-52 w-52 rounded-full bg-[#d7b57a]/12 blur-2xl"
                    aria-hidden="true"
                  />
                  <div
                    className="orbit-ring-3d-a pointer-events-none absolute h-56 w-56 rounded-full border border-[#d7b57a]/25"
                    aria-hidden="true"
                  />
                  <div
                    className="orbit-ring-3d-b pointer-events-none absolute h-60 w-60 rounded-full border border-dashed border-white/10"
                    aria-hidden="true"
                  />

                  <div className="depth-2 relative">
                    {person.photo ? (
                      <Image
                        src={person.photo}
                        alt={`${person.name}, ${person.role} at Good As Gold Cyber Technologies Inc.`}
                        width={208}
                        height={208}
                        sizes="208px"
                        preload={index < 3}
                        className="h-48 w-48 rounded-full object-cover ring-2 ring-[#d7b57a]/55 transition-transform duration-500 group-hover:scale-[1.04] group-hover:ring-[#f4d79b]"
                      />
                    ) : (
                      <div className="flex h-48 w-48 items-center justify-center rounded-full border border-[#d7b57a]/45 bg-[#d7b57a]/10 text-4xl font-semibold tracking-[0.14em] text-[#f4d79b]">
                        {person.initials}
                      </div>
                    )}
                  </div>
                </div>

                <div className="depth-1 relative z-10 flex flex-1 flex-col p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#d7b57a]">
                    {person.role}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-white">{person.name}</h3>
                  <p className="mt-4 leading-7 text-stone-300">{person.bio}</p>
                </div>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>
      </section>

      <Reveal3D className="mt-20">
        <section
          className="panel-surface flex flex-col justify-between gap-8 rounded-[28px] border border-white/10 bg-[#090d12] p-8 sm:p-10 lg:flex-row lg:items-center"
          aria-labelledby="board"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d7b57a]">
              Board of Directors
            </p>
            <h2 id="board" className="font-display mt-3 text-3xl font-semibold text-white">
              Governance with a clear point of view.
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-stone-300">
              Good As Gold Cyber Technologies Inc. maintains advisory and governance oversight focused on security accountability, responsible AI adoption, and durable client value across international engagements.
            </p>
          </div>
          <div className="shrink-0 rounded-2xl border border-[#d7b57a]/25 bg-[#0d1218]/90 px-6 py-5">
            <Image
              src="/images/good-as-gold-logo.png"
              alt="Good As Gold Cyber Technologies Inc."
              width={580}
              height={208}
              className="h-14 w-auto object-contain"
            />
          </div>
        </section>
      </Reveal3D>
    </main>
  );
}