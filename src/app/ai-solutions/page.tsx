import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, BrainCircuit, Database, Search, Workflow } from "lucide-react";

import { CyberScene3D } from "@/components/cyber-scene-3d";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { aiCapabilities } from "@/data/site-content";
import { buildBreadcrumbSchema, buildPageMetadata, buildServiceSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Solutions, LLM & Agent Engineering",
  description:
    "Design and deploy production AI systems, custom LLM integrations, RAG pipelines, autonomous AI agents, and intelligent workflow automation with Good As Gold.",
  path: "/ai-solutions",
  keywords: [
    "AI solution development",
    "LLM integration services",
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
    name: "AI Solution Building & Implementation",
    serviceType: "Artificial Intelligence & Machine Learning Engineering",
    description:
      "Production generative AI systems, Large Language Model integrations, RAG architectures, AI agents, and intelligent workflow automation.",
    path: "/ai-solutions",
    capabilities: aiCapabilities,
  }),
];

const workflow = [
  { title: "Discovery", description: "Clarify the business opportunity and success criteria.", icon: Search },
  { title: "Architecture", description: "Design the right data and model stack for scale.", icon: Database },
  { title: "Implementation", description: "Build, integrate, and test AI across critical workflows.", icon: Bot },
  { title: "Optimization", description: "Measure performance, refine reliability, and improve outcomes.", icon: Workflow },
];

export default function AiSolutionsPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={aiSchemas} />

      <PageHeader
        eyebrow="AI Solutions"
        title="INTELLIGENCE, ENGINEERED."
        description="We build AI solutions that move beyond experimentation and into real business operations."
      />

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
              We help organizations identify where intelligence can create measurable impact, then design and implement secure, reliable, production-grade AI capabilities.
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

      <section className="mt-20" aria-labelledby="ai-delivery-workflow">
        <h2 id="ai-delivery-workflow" className="sr-only">
          AI Delivery Workflow
        </h2>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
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
