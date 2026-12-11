import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";

import { CyberScene3D } from "@/components/cyber-scene-3d";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { globalMarkets } from "@/data/site-content";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Global Presence & International Delivery",
  description:
    "International technology delivery and strategic partnerships across the Americas, Europe, Australia, the Middle East, and Asia-Pacific.",
  path: "/global-presence",
  keywords: [
    "global software delivery network",
    "international IT consulting",
    "Americas Europe APAC technology partner",
  ],
});

const globalPresenceSchemas = [
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Global Presence", path: "/global-presence" },
  ]),
];

export default function GlobalPresencePage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={globalPresenceSchemas} />

      <PageHeader
        eyebrow="Global Presence"
        title="GLOBAL THINKING. LOCAL EXECUTION."
        description="Good As Gold Cyber Technologies Inc. collaborates with organizations and partners across the Americas, Europe, Australia, the Middle East, and Asia-Pacific."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <Reveal3D priority>
          <TiltCard maxTilt={5} className="panel-surface relative overflow-hidden rounded-[28px] border border-white/10 p-6">
            <div
              className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(215,181,122,0.16),transparent_30%)]"
              aria-hidden="true"
            />
            <CyberScene3D
              variant="globe"
              className="h-[420px] rounded-[22px] border border-white/10 bg-[radial-gradient(circle_at_center,_rgba(17,27,36,0.9),rgba(10,11,15,0.98))]"
            />
          </TiltCard>
        </Reveal3D>

        <div className="grid gap-4 sm:grid-cols-2">
          {globalMarkets.map((market, index) => (
            <Reveal3D key={market} priority delay={index * 70}>
              <TiltCard
                maxTilt={8}
                className="rounded-[24px] border border-white/10 bg-[#0d1218] p-5 hover:border-[#d7b57a]/55"
              >
                <div className="depth-2 mb-3 flex items-center gap-2 text-[#f4d79b]">
                  <Globe2 size={16} />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em]">
                    0{index + 1}
                  </span>
                </div>
                <h2 className="depth-1 relative z-10 text-xl font-semibold text-white">{market}</h2>
              </TiltCard>
            </Reveal3D>
          ))}

          <Reveal3D priority delay={350}>
            <Link
              href="/contact?service=Global+Partnership"
              className="flex h-full flex-col justify-between rounded-[24px] border border-[#d7b57a]/35 bg-[#d7b57a]/10 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d7b57a]/70"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f4d79b]">
                Partner With Us
              </span>
              <span className="mt-3 inline-flex items-center gap-2 text-lg font-semibold text-white">
                Start a Global Engagement <ArrowRight size={16} />
              </span>
            </Link>
          </Reveal3D>
        </div>
      </div>
    </main>
  );
}
