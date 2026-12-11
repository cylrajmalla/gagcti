import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Users, Zap } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { buildBreadcrumbSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "IT Staff Augmentation & Dedicated Engineering Teams",
  description:
    "Scale delivery quickly with pre-vetted AI engineers, cybersecurity specialists, full-stack developers, and data architects integrated into your team.",
  path: "/staff-augmentation",
  keywords: [
    "IT staff augmentation company",
    "dedicated software engineering teams",
    "hire AI and cybersecurity engineers",
    "global tech talent augmentation",
  ],
});

const offerings = [
  {
    title: "Engineering talent",
    description: "Access skilled developers, engineers, and technical specialists when you need them.",
    icon: Users,
  },
  {
    title: "Flexible scaling",
    description: "Expand or adjust delivery capacity without changing your core organizational structure.",
    icon: Zap,
  },
  {
    title: "Project support",
    description: "Plug into active initiatives across AI, security, software, and data workstreams.",
    icon: BriefcaseBusiness,
  },
];

const staffSchemas = [
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Staff Augmentation", path: "/staff-augmentation" },
  ]),
  buildServiceSchema({
    name: "IT Staff Augmentation & Dedicated Technical Specialists",
    serviceType: "IT Staff Augmentation",
    description:
      "Pre-vetted software engineers, AI specialists, cybersecurity analysts, and cloud/data professionals integrated directly into client engineering teams.",
    path: "/staff-augmentation",
    capabilities: offerings.map((o) => o.title),
  }),
];

export default function StaffAugmentationPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={staffSchemas} />

      <PageHeader
        eyebrow="Staff Augmentation"
        title="Technology talent that fits your pace."
        description="We provide highly skilled engineering and technology professionals to extend internal teams and accelerate delivery with minimal friction."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {offerings.map(({ title, description, icon: Icon }, index) => (
          <Reveal3D key={title} priority delay={index * 80} className="h-full">
            <TiltCard
              maxTilt={8}
              className="panel-surface h-full rounded-[24px] border border-white/10 p-6 hover:border-[#d7b57a]/55"
            >
              <div className="depth-2 mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d7b57a]/35 bg-[#d7b57a]/10 text-[#f4d79b]">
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

      <Reveal3D className="mt-16">
        <div className="rounded-[28px] border border-white/10 bg-[#090d12] p-8">
          <h2 className="font-display text-3xl font-semibold text-white">
            Designed for high-velocity environments.
          </h2>
          <p className="mt-5 max-w-3xl text-stone-300">
            Whether you need to augment a team for a digital transformation initiative, support a software roadmap, or bring specialized expertise into a cybersecurity or AI program, we provide professionals who can integrate quickly and contribute with confidence.
          </p>
        </div>
      </Reveal3D>

      <Reveal3D className="mt-16 flex justify-center">
        <Link
          href="/contact?service=IT+Staff+Augmentation"
          className="btn-gold-3d inline-flex items-center gap-2 rounded-full bg-[#d7b57a] px-6 py-3 text-sm font-semibold text-[#0a0b0d]"
        >
          Talk to Our Team <ArrowRight size={16} />
        </Link>
      </Reveal3D>
    </main>
  );
}
