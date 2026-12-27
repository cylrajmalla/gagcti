import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cloud, Code2, Database, GitBranch, Rocket } from "lucide-react";

import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { RelatedLinks } from "@/components/related-links";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { softwareLifecycle, technologyCategories } from "@/data/site-content";
import {
  softwareCapabilityDetails,
  softwareFaqs,
  softwareRelatedLinks,
} from "@/data/page-content";
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";

const pageTitle = "Custom Software & SaaS Development Services | Good As Gold";
const pageDescription =
  "Custom software development for web, mobile, SaaS, and enterprise platforms, from discovery and architecture through testing, deployment, and DevOps.";

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/software-engineering",
  absoluteTitle: true,
  keywords: [
    "custom software development",
    "SaaS development services",
    "legacy system modernization",
    "digital transformation",
    "web and mobile application development",
  ],
});

const softwareSchemas = [
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Software Engineering", path: "/software-engineering" },
  ]),
  buildServiceSchema({
    name: "Custom Software & SaaS Development Services",
    serviceType: "Software Engineering & Product Development",
    description: pageDescription,
    path: "/software-engineering",
    capabilities: [...technologyCategories, "Legacy system modernization", "Digital transformation"],
  }),
  buildFaqPageSchema(softwareFaqs, "/software-engineering"),
];

const badges = [
  { title: "Product engineering", icon: Code2 },
  { title: "Cloud delivery", icon: Cloud },
  { title: "Data integration", icon: Database },
  { title: "Release operations", icon: Rocket },
];

export default function SoftwareEngineeringPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={softwareSchemas} />

      <PageHeader
        eyebrow="From Concept to Production."
        title="Custom Software Engineering: From Concept to Production"
        description="We support the complete software lifecycle, from discovery and architecture through deployment, optimization, and long-term feature evolution."
      />

      <Reveal3D className="mt-10 max-w-4xl space-y-5 text-base leading-7 text-stone-300">
        <p>
          Good As Gold provides custom software development for web applications, mobile products,
          SaaS platforms, enterprise systems, APIs, and cloud-native services. Engagements cover
          discovery, architecture, design, development, testing, deployment, DevOps, and later
          optimization. The goal is software that can be operated and extended by the teams who own
          it, with security and quality treated as part of delivery rather than a final gate.
        </p>
        <p>
          Some organizations need a new product. Others need to modernize a system that still runs
          the business. We handle both, including the integrations, data movement, and release
          practices that make a platform usable after the first launch.
        </p>
      </Reveal3D>

      <Reveal3D priority className="mt-14">
        <div className="rounded-[30px] border border-white/10 bg-[#090d12] p-6 sm:p-8">
          <h2 className="sr-only">Software delivery lifecycle</h2>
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
                <h3 className="depth-1 relative z-10 text-lg font-semibold text-white">{title}</h3>
              </TiltCard>
            ))}
          </div>
        </div>
      </Reveal3D>

      <section className="mt-20" aria-labelledby="software-capabilities-heading">
        <Reveal3D>
          <h2
            id="software-capabilities-heading"
            className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Software engineering capabilities
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-stone-300">
            We choose the stack and delivery approach for the product’s users, integrations, and
            operating model. The categories below are the kinds of systems we design and build.
          </p>
        </Reveal3D>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {softwareCapabilityDetails.map((capability, index) => (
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

      <Reveal3D delay={100} className="mt-16">
        <section
          aria-labelledby="technology-categories-heading"
          className="rounded-[28px] border border-white/10 bg-[#0d1217]/80 p-8"
        >
          <div className="mb-6 flex items-center gap-3 text-[#f4d79b]">
            <GitBranch size={20} />
            <h2
              id="technology-categories-heading"
              className="text-[11px] font-semibold uppercase tracking-[0.28em]"
            >
              Technology categories
            </h2>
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
        </section>
      </Reveal3D>

      <section
        id="legacy-modernization"
        className="mt-20 scroll-mt-28"
        aria-labelledby="legacy-modernization-heading"
      >
        <Reveal3D>
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#d7b57a]">
            Digital Transformation
          </p>
          <h2
            id="legacy-modernization-heading"
            className="font-display mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Legacy System Modernization & Digital Transformation
          </h2>
          <div className="mt-6 max-w-4xl space-y-4 text-base leading-7 text-stone-300">
            <p>
              Digital transformation is the work of making existing operations support a new product,
              a new operating model, or a more reliable technology estate. For many organizations that
              means legacy system modernization: understanding what the current applications do,
              which integrations they depend on, and which parts should be retained, wrapped,
              replaced, or retired.
            </p>
            <p>
              We start with a current-state assessment covering architecture, data, security,
              release practices, and the workflows people actually follow. From there we define a
              staged roadmap. Early stages often stabilize the systems that cannot fail, introduce
              APIs or data extracts, and move selected workloads to a more maintainable platform.
              Later stages replace remaining modules, adopt cloud services where they reduce
              operational burden, and add automation where manual work is the bottleneck.
            </p>
            <p>
              Modernization is rarely only a rewrite. It usually combines{" "}
              <Link
                href="/software-engineering"
                className="text-[#f4d79b] underline-offset-4 hover:underline"
              >
                custom software engineering
              </Link>
              ,{" "}
              <Link href="/data-analytics" className="text-[#f4d79b] underline-offset-4 hover:underline">
                data platform work
              </Link>
              ,{" "}
              <Link href="/cybersecurity" className="text-[#f4d79b] underline-offset-4 hover:underline">
                security architecture
              </Link>
              , and, where it helps,{" "}
              <Link href="/ai-solutions" className="text-[#f4d79b] underline-offset-4 hover:underline">
                AI-enabled workflows
              </Link>
              . Teams that need extra capacity can use{" "}
              <Link
                href="/staff-augmentation"
                className="text-[#f4d79b] underline-offset-4 hover:underline"
              >
                staff augmentation
              </Link>{" "}
              while internal owners keep control of the roadmap. Sector context for this work is on
              our{" "}
              <Link href="/industries" className="text-[#f4d79b] underline-offset-4 hover:underline">
                industries
              </Link>{" "}
              page.
            </p>
          </div>
        </Reveal3D>
      </section>

      <section className="mt-20" aria-labelledby="software-engagement-heading">
        <Reveal3D>
          <div className="rounded-[28px] border border-white/10 bg-[#090d12] p-8">
            <h2
              id="software-engagement-heading"
              className="font-display text-3xl font-semibold text-white"
            >
              Delivery and engagement
            </h2>
            <div className="mt-6 space-y-4 text-base leading-7 text-stone-300">
              <p>
                Project delivery is a good fit when the outcome is a defined product, platform, or
                modernization stage. A dedicated team works when the roadmap will continue after the
                first release. Staff augmentation fits when your engineers already own the product
                and need additional capacity in specific skills.
              </p>
              <p>
                Across those models we keep discovery, architecture, testing, and release discipline
                visible. Stakeholders should be able to see what is being built, how quality is
                checked, and how the system will be operated. That is what makes software delivery
                sustainable after the initial project team steps back.
              </p>
            </div>
          </div>
        </Reveal3D>
      </section>

      <RelatedLinks
        id="software-related"
        title="Related services and industries"
        description="Software programs often include AI features, security review, data platforms, and extra engineering capacity."
        links={softwareRelatedLinks}
      />

      <FaqSection
        title="Custom software questions"
        description="Answers about scope, modernization, quality, and how software engagements start."
        faqs={softwareFaqs}
      />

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
