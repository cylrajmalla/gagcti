import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, DatabaseZap, Lock, Radar, Shield, ShieldCheck } from "lucide-react";

import { CyberScene3D } from "@/components/cyber-scene-3d";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { securityCapabilities } from "@/data/site-content";
import { buildBreadcrumbSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Cybersecurity & Zero-Trust Architecture",
  description:
    "Protect cloud infrastructure, applications, endpoints, and critical data with security assessments, vulnerability management, and zero-trust architecture.",
  path: "/cybersecurity",
  keywords: [
    "cybersecurity consulting services",
    "application and cloud security",
    "zero-trust security architecture",
    "vulnerability management and compliance",
    "security assessment services",
  ],
});

const cybersecuritySchemas = [
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Cybersecurity", path: "/cybersecurity" },
  ]),
  buildServiceSchema({
    name: "Enterprise Cybersecurity & Zero-Trust Engineering",
    serviceType: "Cybersecurity Consulting & Managed Protection",
    description:
      "Security assessment, application security, cloud and endpoint protection, vulnerability management, security architecture, and compliance support.",
    path: "/cybersecurity",
    capabilities: securityCapabilities,
  }),
];

const focusAreas = [
  {
    title: "Risk reduction",
    description: "Identify gaps and prioritize actions based on business impact and threat exposure.",
    icon: Shield,
  },
  {
    title: "Secure architecture",
    description: "Design systems with security embedded from the foundation upward.",
    icon: Lock,
  },
  {
    title: "Continuous coverage",
    description: "Monitor, respond, and adapt to changing operational and threat landscapes.",
    icon: Radar,
  },
  {
    title: "Data protection",
    description: "Protect sensitive information across applications, cloud environments, and endpoints.",
    icon: DatabaseZap,
  },
];

export default function CybersecurityPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={cybersecuritySchemas} />

      <PageHeader
        eyebrow="Cybersecurity"
        title="SECURITY BY DESIGN."
        description="Position cybersecurity as a core engineering principle rather than an afterthought."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <Reveal3D priority>
          <TiltCard maxTilt={6} className="panel-surface rounded-[28px] border border-white/10 p-6 sm:p-7">
            <div className="depth-1 relative z-10">
              <div className="mb-6 flex items-center gap-3 text-[#f4d79b]">
                <ShieldCheck size={24} />
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.28em]">
                  Security-first delivery
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {securityCapabilities.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-black/25 px-2.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-stone-200 transition-colors hover:border-[#d7b57a]/45"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-6 text-stone-300">
                Security needs to be present from the first architecture decision through deployment, monitoring, and operational improvement. We build resilient programs that align technology risk, business priorities, and compliance needs.
              </p>
            </div>
          </TiltCard>
        </Reveal3D>

        <Reveal3D priority>
          <TiltCard maxTilt={5} className="rounded-[28px] border border-white/10 bg-[#0d1217]/90 p-6">
            <div className="depth-1 relative z-10">
              <div className="mb-4 flex items-center justify-between text-[#f4d79b]">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={22} />
                  <h2 className="text-[10px] font-semibold uppercase tracking-[0.28em]">
                    Security architecture
                  </h2>
                </div>
                <span className="text-xs text-[#f4d79b]">3D Perimeter</span>
              </div>
              <CyberScene3D
                variant="shield"
                compact
                className="mb-4 h-48 rounded-2xl border border-white/10 bg-[#080b0f]"
              />
              <div className="grid gap-2.5 sm:grid-cols-2">
                {securityCapabilities.slice(0, 6).map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5"
                  >
                    <span className="text-xs text-stone-200">{item}</span>
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#d7b57a] shadow-[0_0_14px_rgba(215,181,122,0.85)]" />
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>
        </Reveal3D>
      </div>

      <section className="mt-20" aria-labelledby="cybersecurity-focus-areas">
        <h2 id="cybersecurity-focus-areas" className="sr-only">
          Core Cybersecurity Focus Areas
        </h2>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {focusAreas.map(({ title, description, icon: Icon }, index) => (
            <Reveal3D key={title} delay={index * 70} className="h-full">
              <TiltCard
                maxTilt={8}
                className="panel-surface h-full rounded-[24px] border border-white/10 p-6 hover:border-[#d7b57a]/55"
              >
                <div className="depth-2 mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d7b57a]/35 bg-[#d7b57a]/10 text-[#f4d79b]">
                  <Icon size={20} />
                </div>
                <h3 className="depth-1 relative z-10 text-xl font-semibold text-white">{title}</h3>
                <p className="depth-1 relative z-10 mt-4 text-sm leading-7 text-stone-300">
                  {description}
                </p>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>
      </section>

      <Reveal3D className="mt-16 flex justify-center">
        <Link
          href="/contact?service=Cybersecurity"
          className="btn-gold-3d inline-flex items-center gap-2 rounded-full bg-[#d7b57a] px-6 py-3 text-sm font-semibold text-[#0a0b0d]"
        >
          Strengthen Your Security <ArrowRight size={16} />
        </Link>
      </Reveal3D>
    </main>
  );
}
