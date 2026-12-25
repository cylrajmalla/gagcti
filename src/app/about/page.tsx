import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  MapPin,
  Network,
  Shield,
  Sparkles,
} from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { buildBreadcrumbSchema, buildPageMetadata, buildWebPageSchema, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us & Global Offices",
  description:
    "Discover how Good As Gold Cyber Technologies Inc. pairs New York headquarters and Kathmandu engineering talent to deliver AI, cybersecurity, and custom software worldwide.",
  path: "/about",
  keywords: [
    "about Good As Gold Cyber Technologies",
    "New York and Kathmandu technology company",
    "global software and cybersecurity partner",
  ],
});

const aboutSchemas = [
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]),
  {
    ...buildWebPageSchema({
      name: `About ${SITE_NAME}`,
      description:
        "Discover how Good As Gold Cyber Technologies Inc. pairs New York headquarters and Kathmandu engineering talent to deliver AI, cybersecurity, and custom software worldwide.",
      path: "/about",
      type: "AboutPage",
    }),
    mainEntity: {
      "@id": `${SITE_URL}/#organization`,
    },
  },
];

function OfficeMap({
  title,
  lat,
  lng,
  markerLabel,
}: {
  title: string;
  lat: string;
  lng: string;
  markerLabel: string;
}) {
  const galliMapKey = process.env.NEXT_PUBLIC_GALLI_MAP_KEY?.trim() ?? "";

  if (!galliMapKey) {
    return (
      <div className="flex h-[320px] w-full items-center justify-center bg-[#07090d] px-6 text-center sm:h-[360px]">
        <p className="max-w-sm text-sm leading-6 text-stone-300">
          The interactive map is unavailable right now. Use Open Map to view this office location.
        </p>
      </div>
    );
  }

  const src = `https://gallimap.com/static/map.html?lat=${lat}&lng=${lng}&markerColor=%23d7b57a&markerLabel=${encodeURIComponent(markerLabel)}&accessToken=${encodeURIComponent(galliMapKey)}`;

  return (
    <iframe
      title={title}
      src={src}
      className="h-[320px] w-full border-0 sm:h-[360px]"
      loading="lazy"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
      sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
    />
  );
}

const pillars = [
  {
    title: "Global technology capability",
    description:
      "We operate with a global mindset and delivery model designed for international business environments.",
    icon: Globe2,
  },
  {
    title: "Engineering excellence",
    description:
      "We apply disciplined engineering practices to build resilient, performant, and scalable systems.",
    icon: Network,
  },
  {
    title: "AI-first thinking",
    description:
      "Intelligence is embedded into strategy, product design, and operational workflows across engagements.",
    icon: Sparkles,
  },
  {
    title: "Security by design",
    description:
      "Cybersecurity is treated as a foundation to every architecture, platform, and operational decision.",
    icon: Shield,
  },
];

export default function AboutPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={aboutSchemas} />

      <PageHeader
        eyebrow="About"
        title="Technology Without Boundaries."
        description="Good As Gold Cyber Technologies Inc. combines technology expertise, strategic thinking, and global talent to help organizations build, modernize, secure, and scale their technology infrastructure."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.18fr_0.82fr] lg:items-center">
        <Reveal3D priority className="space-y-5">
          <p className="text-lg text-stone-200">
            We help organizations turn ambitious digital strategies into practical results through secure architecture, modern software delivery, and meaningful business transformation.
          </p>
          <p className="text-stone-300">
            From AI strategy and platform modernization to cybersecurity and custom engineering, we work as a strategic technology partner focused on sustainable growth and operational resilience.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="btn-gold-3d inline-flex items-center gap-2 rounded-full bg-[#d7b57a] px-5 py-3 text-sm font-semibold text-[#0a0b0d]"
            >
              Start a Conversation <ArrowRight size={16} />
            </Link>
            <Link
              href="/leadership"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/4 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#d7b57a]/60 hover:text-[#f4d79b]"
            >
              Meet Leadership
            </Link>
          </div>
        </Reveal3D>

        <Reveal3D priority delay={90}>
          <TiltCard
            maxTilt={6}
            className="panel-surface rounded-[28px] border border-[#d7b57a]/30 p-7 hover:border-[#d7b57a]/60"
          >
            <div className="depth-1 relative z-10 flex flex-col items-start gap-5">
              <Image
                src="/images/good-as-gold-logo.png"
                alt="Good As Gold Cyber Technologies Inc. official logo"
                width={580}
                height={208}
                className="h-16 w-auto object-contain drop-shadow-[0_0_20px_rgba(215,181,122,0.2)]"
              />
              <p className="text-sm leading-6 text-stone-300">
                Headquartered in New York with engineering operations in Kathmandu, serving enterprise clients across five global regions.
              </p>
            </div>
          </TiltCard>
        </Reveal3D>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Reveal3D>
          <section className="overflow-hidden rounded-[24px] border border-white/10 bg-[#090d12]">
            <div className="flex flex-wrap items-start justify-between gap-4 p-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d7b57a]/35 bg-[#11151c] p-1.5">
                  <Image
                    src="/images/brand-emblem.png"
                    alt="Good As Gold Cyber Tech Inc. emblem"
                    width={36}
                    height={36}
                    className="h-7 w-7 object-contain"
                  />
                </div>
                <div>
                  <div className="mb-1 flex items-center gap-2 text-[#f4d79b]">
                    <MapPin size={14} />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em]">
                      Good As Gold Cyber Tech Inc. — Nepal Office
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold text-white">Gyaneshwor, Kathmandu</h2>
                </div>
              </div>
              <a
                href="https://www.openstreetmap.org/?mlat=27.7093&mlon=85.3291#map=16/27.7093/85.3291"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#f4d79b] transition-colors hover:text-white"
              >
                Open Map <ArrowUpRight size={14} />
              </a>
            </div>
            <OfficeMap
              title="Good As Gold Cyber Tech Inc. Nepal office in Gyaneshwor, Kathmandu"
              lat="27.709299804378418"
              lng="85.32909097152516"
              markerLabel="Good As Gold Cyber Tech Inc. - Nepal Office"
            />
          </section>
        </Reveal3D>

        <Reveal3D delay={120}>
          <section className="overflow-hidden rounded-[24px] border border-white/10 bg-[#090d12]">
            <div className="flex flex-wrap items-start justify-between gap-4 p-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d7b57a]/35 bg-[#11151c] p-1.5">
                  <Image
                    src="/images/brand-emblem.png"
                    alt="Good As Gold Cyber Tech Inc. emblem"
                    width={36}
                    height={36}
                    className="h-7 w-7 object-contain"
                  />
                </div>
                <div>
                  <div className="mb-1 flex items-center gap-2 text-[#f4d79b]">
                    <MapPin size={14} />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em]">
                      Good As Gold Cyber Tech Inc. — US Headquarters
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold text-white">
                    425 East 53rd Street, New York, NY 10022
                  </h2>
                </div>
              </div>
              <a
                href="https://www.openstreetmap.org/?mlat=40.7554&mlon=-73.9635#map=16/40.7554/-73.9635"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#f4d79b] transition-colors hover:text-white"
              >
                Open Map <ArrowUpRight size={14} />
              </a>
            </div>
            <OfficeMap
              title="Good As Gold Cyber Tech Inc. United States headquarters at 425 East 53rd Street, New York"
              lat="40.7554162"
              lng="-73.9634544"
              markerLabel="Good As Gold Cyber Tech Inc. - United States Headquarters"
            />
          </section>
        </Reveal3D>
      </div>

      <div className="mt-20 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {pillars.map(({ title, description, icon: Icon }, index) => (
          <Reveal3D key={title} delay={index * 70} className="h-full">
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

      <Reveal3D className="mt-20">
        <div className="rounded-[28px] border border-white/10 bg-[#090d12] p-8">
          <h2 className="font-display text-3xl font-semibold text-white">
            Built for long-term collaboration.
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              "Scalable architecture and modernization roadmaps",
              "Security-first engineering and governance alignment",
              "AI-enabled operations and process optimization",
              "Transparent partnerships with measurable business focus",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-stone-200">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[#f4d79b]" size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal3D>
    </main>
  );
}
