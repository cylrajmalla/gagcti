import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { industries } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Industry expertise across FinTech, healthcare, SaaS, cybersecurity, logistics, manufacturing, and more.",
};

export default function IndustriesPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <PageHeader
        eyebrow="Industries"
        title="Industry alignment for high-stakes digital work."
        description="We help organizations in complex sectors modernize securely, reduce operational friction, and deliver strategic technology outcomes."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
        {industries.map(({ title, description, icon: Icon }, index) => (
          <Reveal3D key={title} delay={(index % 5) * 60} className="h-full">
            <TiltCard
              maxTilt={9}
              className="group flex h-full flex-col rounded-[24px] border border-white/10 bg-[#0d1218] p-5 hover:-translate-y-1 hover:border-[#d7b57a]/60"
            >
              <div className="depth-2 mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#d7b57a]/35 bg-[#d7b57a]/10 text-[#f4d79b] transition-transform duration-300 group-hover:scale-110">
                <Icon size={18} />
              </div>
              <h2 className="depth-1 relative z-10 text-lg font-semibold text-white">{title}</h2>
              <p className="depth-1 relative z-10 mt-3 flex-1 text-sm leading-6 text-stone-300">
                {description}
              </p>
              <Link
                href={`/contact?industry=${encodeURIComponent(title)}`}
                className="depth-1 relative z-10 mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#f4d79b] transition-colors group-hover:text-white"
              >
                Discuss {title} <ArrowRight size={14} />
              </Link>
            </TiltCard>
          </Reveal3D>
        ))}
      </div>
    </main>
  );
}
