import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cloud, Code2, Database, GitBranch, Rocket } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { softwareLifecycle, technologyCategories } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Software Engineering",
  description:
    "Custom software engineering, architecture, QA, deployment, and product delivery services from Good As Gold Cyber Technologies Inc.",
};

const badges = [
  { title: "Product engineering", icon: Code2 },
  { title: "Cloud delivery", icon: Cloud },
  { title: "Data integration", icon: Database },
  { title: "Release operations", icon: Rocket },
];

export default function SoftwareEngineeringPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <PageHeader
        eyebrow="Software Engineering"
        title="FROM CONCEPT TO PRODUCTION."
        description="We support the complete software lifecycle, from discovery and architecture through deployment, optimization, and long-term feature evolution."
      />

      <Reveal3D className="mt-14">
        <div className="rounded-[30px] border border-white/10 bg-[#090d12] p-6 sm:p-8">
          <div className="flex flex-wrap gap-3">
            {softwareLifecycle.map((step, index) => (
              <div key={step} className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center rounded-full border border-[#d7b57a]/40 bg-[#d7b57a]/10 px-4 py-2 text-sm font-medium text-[#f4d79b] transition-transform duration-300 hover:-translate-y-0.5">
                  {step}
                </span>
                {index < softwareLifecycle.length - 1 ? (
                  <ArrowRight size={16} className="text-stone-500" />
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {badges.map(({ title, icon: Icon }) => (
              <TiltCard
                key={title}
                maxTilt={8}
                className="rounded-[22px] border border-white/10 bg-[#0d1217] p-5 hover:border-[#d7b57a]/55"
              >
                <div className="depth-2 mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#d7b57a]/35 bg-[#d7b57a]/10 text-[#f4d79b]">
                  <Icon size={18} />
                </div>
                <h2 className="depth-1 relative z-10 text-lg font-semibold text-white">{title}</h2>
              </TiltCard>
            ))}
          </div>
        </div>
      </Reveal3D>

      <Reveal3D delay={100} className="mt-16">
        <div className="rounded-[28px] border border-white/10 bg-[#0d1217]/80 p-8">
          <div className="mb-6 flex items-center gap-3 text-[#f4d79b]">
            <GitBranch size={20} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em]">
              Technology categories
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {technologyCategories.map((category) => (
              <TiltCard
                key={category}
                maxTilt={7}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-sm text-stone-200 hover:border-[#d7b57a]/45"
              >
                <span className="depth-1 relative z-10 block">{category}</span>
              </TiltCard>
            ))}
          </div>
        </div>
      </Reveal3D>

      <Reveal3D className="mt-16 flex justify-center">
        <Link
          href="/contact?service=Software+Engineering"
          className="btn-gold-3d inline-flex items-center gap-2 rounded-full bg-[#d7b57a] px-6 py-3 text-sm font-semibold text-[#0a0b0d]"
        >
          Start a Project <ArrowRight size={16} />
        </Link>
      </Reveal3D>
    </main>
  );
}
