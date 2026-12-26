import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, DatabaseZap, Lock, Radar, Shield, ShieldCheck } from "lucide-react";

import { CyberScene3D } from "@/components/cyber-scene-3d";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { RelatedLinks } from "@/components/related-links";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { securityCapabilities } from "@/data/site-content";
import {
  securityCapabilityDetails,
  securityFaqs,
  securityRelatedLinks,
} from "@/data/page-content";
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";

const pageTitle = "Cybersecurity Services & Security Assessments | Good As Gold";
const pageDescription =
  "Cybersecurity services covering security assessments, application and cloud security, vulnerability management, security architecture, and compliance.";

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/cybersecurity",
  absoluteTitle: true,
  keywords: [
    "cybersecurity services",
    "security assessment services",
    "application and cloud security",
    "vulnerability management",
    "security architecture",
  ],
});

const cybersecuritySchemas = [
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Cybersecurity", path: "/cybersecurity" },
  ]),
  buildServiceSchema({
    name: "Cybersecurity Services & Security Assessments",
    serviceType: "Cybersecurity Consulting & Engineering",
    description: pageDescription,
    path: "/cybersecurity",
    capabilities: securityCapabilities,
  }),
  buildFaqPageSchema(securityFaqs, "/cybersecurity"),
];

const focusAreas = [
  {
    title: "Risk reduction",
    description:
      "Identify gaps and prioritize actions based on business impact and threat exposure. The output is a sequenced plan, not an undifferentiated list of findings.",
    icon: Shield,
  },
  {
    title: "Secure architecture",
    description:
      "Design systems with security embedded from the foundation upward, including identity, trust boundaries, secrets, and logging that engineering teams can operate.",
    icon: Lock,
  },
  {
    title: "Continuous coverage",
    description:
      "Monitor, respond, and adapt as applications, cloud environments, and threats change. Coverage is useful only when owners and response steps are clear.",
    icon: Radar,
  },
  {
    title: "Data protection",
    description:
      "Protect sensitive information across applications, cloud environments, and endpoints, with access and handling practices that match the data’s sensitivity.",
    icon: DatabaseZap,
  },
];

export default function CybersecurityPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={cybersecuritySchemas} />

      <PageHeader
        eyebrow="Security by Design."
        title="Cybersecurity Services, Built Security by Design"
        description="Position cybersecurity as a core engineering principle rather than an afterthought."
      />

      <Reveal3D className="mt-10 max-w-4xl space-y-5 text-base leading-7 text-stone-300">
        <p>
          Good As Gold provides cybersecurity services for organizations that need assessments,
          architecture, and engineering support they can act on. Work covers application security,
          cloud and infrastructure security, endpoint practices, vulnerability management, compliance
          support, and monitoring. The aim is to reduce technology risk in the systems the business
          actually runs, with priorities that reflect impact rather than a generic control catalog.
        </p>
        <p>
          Security by design means the first architecture decision already considers identity, data
          handling, and failure modes. We work with engineering and operations teams so findings
          become changes in code, configuration, and process. When a program also includes software,
          data, or AI delivery, security stays part of that work instead of arriving as a late review.
        </p>
      </Reveal3D>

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
                Security needs to be present from the first architecture decision through deployment,
                monitoring, and operational improvement. We build resilient programs that align
                technology risk, business priorities, and compliance needs.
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

      <section className="mt-20" aria-labelledby="cybersecurity-capabilities-heading">
        <Reveal3D>
          <h2
            id="cybersecurity-capabilities-heading"
            className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Cybersecurity capabilities
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-stone-300">
            Each capability can stand alone or combine into a broader program. Assessments often lead
            to architecture and remediation; monitoring and vulnerability management keep the program
            current after the first round of fixes.
          </p>
        </Reveal3D>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {securityCapabilityDetails.map((capability, index) => (
            <Reveal3D key={capability.title} delay={(index % 3) * 70} className="h-full">
              <TiltCard
                maxTilt={7}
                className="panel-surface h-full rounded-[24px] border border-white/10 p-6 hover:border-[#d7b57a]/55"
              >
                <h3 className="depth-1 relative z-10 text-xl font-semibold text-white">
                  {capability.title}
                </h3>
                <p className="depth-1 relative z-10 mt-4 text-sm leading-7 text-stone-300">
                  {capability.description}
                </p>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>
      </section>

      <section className="mt-20" aria-labelledby="cybersecurity-focus-areas">
        <Reveal3D>
          <h2
            id="cybersecurity-focus-areas"
            className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            How we focus a security program
          </h2>
        </Reveal3D>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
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

      <section className="mt-20" aria-labelledby="cybersecurity-engagement-heading">
        <Reveal3D>
          <div className="rounded-[28px] border border-white/10 bg-[#090d12] p-8">
            <h2
              id="cybersecurity-engagement-heading"
              className="font-display text-3xl font-semibold text-white"
            >
              Delivery and engagement
            </h2>
            <div className="mt-6 space-y-4 text-base leading-7 text-stone-300">
              <p>
                A typical engagement starts by agreeing scope: the applications, cloud accounts,
                identity systems, or processes under review. We gather evidence, interview the people
                who operate the systems, and produce findings with severity, rationale, and a
                recommended owner. Remediation can be guided, co-delivered with your engineers, or
                staffed through{" "}
                <Link
                  href="/staff-augmentation"
                  className="text-[#f4d79b] underline-offset-4 hover:underline"
                >
                  IT staff augmentation
                </Link>
                .
              </p>
              <p>
                Security work often sits beside{" "}
                <Link
                  href="/software-engineering"
                  className="text-[#f4d79b] underline-offset-4 hover:underline"
                >
                  software engineering
                </Link>
                ,{" "}
                <Link href="/ai-solutions" className="text-[#f4d79b] underline-offset-4 hover:underline">
                  AI development
                </Link>
                , and{" "}
                <Link href="/data-analytics" className="text-[#f4d79b] underline-offset-4 hover:underline">
                  data platforms
                </Link>
                . Sector-specific constraints are summarized on our{" "}
                <Link href="/industries" className="text-[#f4d79b] underline-offset-4 hover:underline">
                  industries
                </Link>{" "}
                page. We do not claim third-party certifications that are not stated in our company
                materials; compliance support means helping your organization align controls and
                evidence with the obligations you already have.
              </p>
            </div>
          </div>
        </Reveal3D>
      </section>

      <RelatedLinks
        id="cybersecurity-related"
        title="Related services and industries"
        description="Security programs are stronger when they connect to the software, data, AI, and sector context they protect."
        links={securityRelatedLinks}
      />

      <FaqSection
        title="Cybersecurity questions"
        description="Common questions about assessments, compliance support, and how security engagements start."
        faqs={securityFaqs}
      />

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
