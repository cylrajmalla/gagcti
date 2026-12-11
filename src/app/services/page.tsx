import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { services } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI, cybersecurity, software engineering, data, and digital transformation services from Good As Gold Cyber Technologies Inc.",
};

export default function ServicesPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <PageHeader
        eyebrow="Services"
        title="Technology services built for complex goals."
        description="From AI strategy and software delivery to cybersecurity and digital transformation, we help organizations move from ambition to operational reality."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map(({ title, description, href, icon: Icon }, index) => (
          <Reveal3D key={title} delay={(index % 3) * 80} className="h-full">
            <TiltCard
              maxTilt={8}
              className="group panel-surface flex h-full flex-col rounded-[24px] border border-white/10 p-6 hover:-translate-y-1 hover:border-[#d7b57a]/60 hover:shadow-[0_25px_80px_rgba(215,181,122,0.12)]"
            >
              <div className="depth-2 mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d7b57a]/35 bg-[#d7b57a]/10 text-[#f4d79b] transition-transform duration-300 group-hover:scale-110">
                <Icon size={22} />
              </div>
              <h2 className="depth-1 relative z-10 text-2xl font-semibold text-white">{title}</h2>
              <p className="depth-1 relative z-10 mt-4 flex-1 text-sm leading-7 text-stone-300">
                {description}
              </p>
              <Link
                href={href}
                className="depth-1 relative z-10 mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#f4d79b] transition-colors group-hover:text-white"
              >
                Explore Service <ArrowRight size={16} />
              </Link>
            </TiltCard>
          </Reveal3D>
        ))}
      </div>
    </main>
  );
}
