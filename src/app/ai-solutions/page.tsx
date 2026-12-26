import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, BrainCircuit, Database, Search, Workflow } from "lucide-react";

import { CyberScene3D } from "@/components/cyber-scene-3d";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { RelatedLinks } from "@/components/related-links";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { aiCapabilities } from "@/data/site-content";
import { aiCapabilityDetails, aiFaqs, aiRelatedLinks } from "@/data/page-content";
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";

const pageTitle = "AI & LLM Development Services | Good As Gold";
const pageDescription =
  "AI development services for production: generative AI, LLM applications, AI agents, RAG, intelligent search, and automation built securely for your teams.";

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/ai-solutions",
  absoluteTitle: true,
  keywords: [
    "AI development services",
    "LLM development services",
    "AI agent development",
    "retrieval augmented generation RAG",
    "enterprise AI automation",
  ],
});

const aiSchemas = [
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "AI Solutions", path: "/ai-solutions" },
  ]),
  buildServiceSchema({
    name: "AI & LLM Development Services",
    serviceType: "Artificial Intelligence & Machine Learning Engineering",
    description: pageDescription,
    path: "/ai-solutions",
    capabilities: aiCapabilities,
  }),
  buildFaqPageSchema(aiFaqs, "/ai-solutions"),
];

const workflow = [
  {
    title: "Discovery",
    description:
      "Clarify the business opportunity, users, data sources, and success criteria. We identify where AI can change an operation or product, and where a simpler software change is the better first step.",
    icon: Search,
  },
  {
    title: "Architecture",
    description:
      "Design the data, model, retrieval, and application stack for the use case. Architecture includes access control, evaluation, observability, and the integration points with systems already in production.",
    icon: Database,
  },
  {
    title: "Implementation",
    description:
      "Build, integrate, and test the AI capability across the workflows it is meant to support. Delivery includes the surrounding software, not only the model call.",
    icon: Bot,
  },
  {
    title: "Optimization",
    description:
      "Measure quality, latency, cost, and operational reliability. We refine prompts, retrieval, evaluation sets, and fallback behavior so the system continues to serve the original business outcome.",
    icon: Workflow,
  },
];

export default function AiSolutionsPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={aiSchemas} />

      <PageHeader
        eyebrow="Intelligence, Engineered."
        title="AI & LLM Development Services: Intelligence, Engineered."
        description="We build AI solutions that move beyond experimentation and into real business operations."
      />

      <Reveal3D className="mt-10 max-w-4xl space-y-5 text-base leading-7 text-stone-300">
        <p>
          Good As Gold provides AI and LLM development services for organizations that need production
          systems. We design generative AI applications, large language model integrations, AI agents,
          retrieval-augmented generation, intelligent search, and automation that teams can operate
          after launch. The work starts with the decision or workflow that should improve, then covers
          data readiness, architecture, security, and the software required to put the capability in
          front of users.
        </p>
        <p>
          Many AI efforts stall because a prototype never becomes a reliable product. We treat model
          behavior, evaluation, access control, and operational monitoring as part of the same
          delivery. That approach helps product, engineering, and operations teams adopt intelligence
          without creating an unowned side system.
        </p>
      </Reveal3D>

      <div className="mt-14 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <Reveal3D priority>
          <TiltCard maxTilt={6} className="panel-surface rounded-[28px] border border-white/10 p-6 sm:p-7">
            <div className="depth-2 mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d7b57a]/35 bg-[#d7b57a]/10 text-[#f4d79b]">
              <BrainCircuit size={22} />
            </div>
            <h2 className="depth-1 relative z-10 text-3xl font-semibold text-white">
              Practical AI for mission-critical work.
            </h2>
            <p className="depth-1 relative z-10 mt-5 text-stone-300">
              We help organizations identify where intelligence can create measurable impact, then
              design and implement secure, reliable, production-grade AI capabilities.
            </p>
            <div className="depth-1 relative z-10 mt-8 flex flex-wrap gap-3">
              {aiCapabilities.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#d7b57a]/30 bg-[#d7b57a]/10 px-3 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#f4d79b] transition-transform duration-300 hover:-translate-y-0.5"
                >
                  {item}
                </span>
              ))}
            </div>
          </TiltCard>
        </Reveal3D>

        <Reveal3D priority>
          <TiltCard maxTilt={5} className="panel-surface rounded-[28px] border border-white/10 p-6">
            <CyberScene3D
              variant="neural"
              className="h-[340px] rounded-[22px] border border-white/10 bg-[#0b0e12]"
            />
          </TiltCard>
        </Reveal3D>
      </div>

      <section className="mt-20" aria-labelledby="ai-capabilities-heading">
        <Reveal3D>
          <h2
            id="ai-capabilities-heading"
            className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            AI capabilities we design and implement
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-stone-300">
            Each capability is delivered as part of a working system: data, application, controls, and
            a way to measure whether the result is good enough for the people who will use it.
          </p>
        </Reveal3D>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {aiCapabilityDetails.map((capability, index) => (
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

      <section className="mt-20" aria-labelledby="ai-delivery-workflow">
        <Reveal3D>
          <h2
            id="ai-delivery-workflow"
            className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            How AI delivery works
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-stone-300">
            Engagements follow a practical sequence from discovery through optimization. The same
            sequence works for a first production use case and for later expansion into additional
            workflows.
          </p>
        </Reveal3D>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {workflow.map(({ title, description, icon: Icon }, index) => (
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

      <section className="mt-20" aria-labelledby="ai-engagement-heading">
        <Reveal3D>
          <div className="rounded-[28px] border border-white/10 bg-[#090d12] p-8">
            <h2
              id="ai-engagement-heading"
              className="font-display text-3xl font-semibold text-white"
            >
              Engagement models for AI work
            </h2>
            <div className="mt-6 space-y-4 text-base leading-7 text-stone-300">
              <p>
                Some organizations need a scoped build: a retrieval system, an internal assistant, an
                extraction workflow, or an AI feature inside an existing product. Others need a
                dedicated team that can continue shipping after the first release. When the internal
                team already owns the roadmap, staff augmentation can add AI engineers without
                changing product ownership.
              </p>
              <p>
                In every model we keep security and software quality in view. AI features inherit the
                same expectations as the rest of the application: authenticated access, careful data
                handling, reviewable behavior, and a path to operate the system. Related work often
                includes{" "}
                <Link href="/data-analytics" className="text-[#f4d79b] underline-offset-4 hover:underline">
                  data engineering
                </Link>
                ,{" "}
                <Link href="/cybersecurity" className="text-[#f4d79b] underline-offset-4 hover:underline">
                  cybersecurity
                </Link>
                , and{" "}
                <Link
                  href="/software-engineering"
                  className="text-[#f4d79b] underline-offset-4 hover:underline"
                >
                  custom software engineering
                </Link>
                . Industry context is covered on our{" "}
                <Link href="/industries" className="text-[#f4d79b] underline-offset-4 hover:underline">
                  industries
                </Link>{" "}
                page.
              </p>
            </div>
          </div>
        </Reveal3D>
      </section>

      <RelatedLinks
        id="ai-related"
        title="Related services and industries"
        description="AI delivery usually connects to data, security, software, and the sector the system will serve."
        links={aiRelatedLinks}
      />

      <FaqSection
        title="AI and LLM development questions"
        description="Straight answers about scope, production delivery, integrations, and how to start."
        faqs={aiFaqs}
      />

      <Reveal3D className="mt-16 flex justify-center">
        <Link
          href="/contact?service=AI+Solution+Building+%26+Implementation"
          className="btn-gold-3d inline-flex items-center gap-2 rounded-full bg-[#d7b57a] px-6 py-3 text-sm font-semibold text-[#0a0b0d]"
        >
          Build With AI <ArrowRight size={16} />
        </Link>
      </Reveal3D>
    </main>
  );
}
