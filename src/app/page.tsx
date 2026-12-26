import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  ChevronRight,
  Cpu,
  Globe2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { CyberScene3D } from "@/components/cyber-scene-3d";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { Reveal3D } from "@/components/reveal-3d";
import { SectionIntro } from "@/components/section-intro";
import { TiltCard } from "@/components/tilt-card";
import { homeFaqs } from "@/data/page-content";
import {
  aiCapabilities,
  capabilityStrip,
  globalMarkets,
  industries,
  projectCategories,
  securityCapabilities,
  services,
  softwareLifecycle,
  stats,
  strengths,
  technologyCategories,
  whyGoodAsGold,
} from "@/data/site-content";
import {
  buildFaqPageSchema,
  buildPageMetadata,
  buildWebPageSchema,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

const homeTitle = "AI, Cybersecurity & Software Engineering | Good As Gold";
const homeDescription =
  "Good As Gold builds production AI and LLM systems, cybersecurity programs, custom software, and data platforms, with engineering teams delivered worldwide.";

export const metadata: Metadata = buildPageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
  absoluteTitle: true,
  keywords: [
    "AI software development company",
    "LLM and AI agent engineering",
    "cybersecurity services",
    "custom enterprise software development",
    "global IT staff augmentation",
  ],
});

const homeSchema = [
  buildWebPageSchema({
    name: homeTitle,
    description: homeDescription,
    path: "/",
  }),
  buildFaqPageSchema(homeFaqs, "/"),
  {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${SITE_NAME} Core Capabilities`,
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.title,
      description: service.description,
      url: service.href.startsWith("/contact")
        ? `${SITE_URL}/services`
        : `${SITE_URL}${service.href.split("#")[0]}`,
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
  })),
  },
];

export default function Home() {
  return (
    <main>
      <JsonLd data={homeSchema} />

      <section
        aria-label="Good As Gold Cyber Technologies overview"
        className="section-shell relative pb-20 pt-16 sm:pt-20 lg:pb-28 lg:pt-24"
      >
        <div className="hero-glow gold-ring relative overflow-hidden rounded-[32px] border border-white/10 px-6 py-8 sm:px-8 lg:px-12 lg:py-12">
          <div className="mesh-bg absolute inset-0 opacity-80" aria-hidden="true" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
            <Reveal3D priority>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d7b57a]/30 bg-[#d7b57a]/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f4d79b]">
                <Sparkles size={12} /> Building the intelligence behind tomorrow.
              </div>
              <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
                AI, Cybersecurity & Software Engineering for Global Business
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-stone-200">
                AI. Cybersecurity. Software. Data. Built for the next generation of global business.
              </p>
              <p className="mt-4 max-w-2xl text-base leading-7 text-stone-300">
                Good As Gold Cyber Technologies Inc. builds production AI and LLM systems,
                cybersecurity programs, custom software, and data platforms, and provides IT staff
                augmentation for organizations worldwide.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/services"
                  className="btn-gold-3d inline-flex items-center justify-center gap-2 rounded-full bg-[#d7b57a] px-6 py-3.5 text-sm font-semibold text-[#0a0b0d]"
                >
                  Explore Our Capabilities
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/4 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d7b57a]/60 hover:text-[#f4d79b]"
                >
                  Talk to Our Team
                </Link>
              </div>
            </Reveal3D>

            <Reveal3D priority className="scene-3d relative">
              <TiltCard
                maxTilt={6}
                className="animate-float-3d panel-surface relative overflow-hidden rounded-[28px] border border-white/10 p-5"
              >
                <div
                  className="absolute -right-10 top-10 h-40 w-40 rounded-full bg-[#d7b57a]/12 blur-3xl"
                  aria-hidden="true"
                />
                <div className="depth-1 relative z-10 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-[#0d1217]/90 p-4 transition-colors hover:border-[#d7b57a]/45">
                    <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#d7b57a]/40 bg-[#d7b57a]/10 text-[#f4d79b]">
                      <BrainCircuit size={20} />
                    </div>
                    <p className="text-xs uppercase tracking-[0.2em] text-stone-400">AI Systems</p>
                    <p className="mt-2 text-2xl font-semibold text-white">LLM + Agent</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#0d1217]/90 p-4 transition-colors hover:border-[#d7b57a]/45">
                    <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#d7b57a]/40 bg-[#d7b57a]/10 text-[#f4d79b]">
                      <ShieldCheck size={20} />
                    </div>
                    <p className="text-xs uppercase tracking-[0.2em] text-stone-400">Security</p>
                    <p className="mt-2 text-2xl font-semibold text-white">By Design</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#0d1217]/90 p-4 sm:col-span-2">
                    <div className="mb-3 flex items-center justify-between">
                      <p className="text-xs uppercase tracking-[0.2em] text-stone-400">Global network</p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f4d79b]">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-[#f4d79b]" />
                        Live 3D
                      </span>
                    </div>
                    <CyberScene3D
                      variant="globe"
                      compact
                      className="h-48 rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_center,_rgba(215,181,122,0.14),transparent_45%),linear-gradient(180deg,#111820,#090c10)]"
                    />
                  </div>
                </div>
              </TiltCard>
            </Reveal3D>
          </div>
        </div>
      </section>

      <div className="border-y border-white/10 bg-[#090c12]/80">
        <div className="section-shell py-4">
          <div className="flex flex-col items-center justify-center gap-3 text-center text-[10px] font-semibold uppercase tracking-[0.28em] text-stone-300 sm:flex-row sm:flex-wrap sm:gap-6 lg:gap-8">
            {capabilityStrip.map((item, index) => (
              <div key={item} className="flex items-center gap-3">
                <span className="transition-colors hover:text-[#f4d79b]">{item}</span>
                {index < capabilityStrip.length - 1 ? (
                  <span className="hidden text-[#d7b57a] sm:inline">|</span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>

      <section aria-label="About Good As Gold" className="section-shell py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <Reveal3D className="scene-3d relative">
            <TiltCard maxTilt={5} className="panel-surface relative overflow-hidden rounded-[28px] border border-white/10 p-6">
              <div
                className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(215,181,122,0.18),transparent_35%)]"
                aria-hidden="true"
              />
              <CyberScene3D
                variant="globe"
                className="h-[420px] rounded-[22px] border border-white/10 bg-[radial-gradient(circle_at_center,_rgba(17,27,36,0.9),rgba(10,11,15,0.98))]"
              />
            </TiltCard>
          </Reveal3D>

          <div>
            <SectionIntro
              eyebrow="About"
              title="Technology Without Boundaries."
              description="Good As Gold Cyber Technologies Inc. combines technology expertise, strategic thinking, and global talent to help organizations build, modernize, secure, and scale their technology infrastructure."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {strengths.map((strength, index) => (
                <Reveal3D key={strength} delay={index * 60}>
                  <TiltCard
                    as="li"
                    maxTilt={6}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/3 p-3.5 text-sm text-stone-200 hover:border-[#d7b57a]/50"
                  >
                    <span className="depth-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d7b57a]/12 text-[#f4d79b]">
                      <ChevronRight size={13} />
                    </span>
                    <span className="depth-1 relative z-10">{strength}</span>
                  </TiltCard>
                </Reveal3D>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-5">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#f4d79b] transition-colors hover:text-white"
              >
                About Our Global Offices <ArrowRight size={16} />
              </Link>
              <Link
                href="/global-presence"
                className="inline-flex items-center gap-2 text-sm font-semibold text-stone-300 transition-colors hover:text-[#f4d79b]"
              >
                Global Presence <ArrowRight size={16} />
              </Link>
              <Link
                href="/leadership"
                className="inline-flex items-center gap-2 text-sm font-semibold text-stone-300 transition-colors hover:text-[#f4d79b]"
              >
                Meet Our Leadership <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Core technology services" className="section-shell pb-24">
        <SectionIntro
          eyebrow="Services"
          title="Focused technology capability for complex business needs."
          description="We design and deliver solutions that connect strategic vision to secure, scalable execution."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map(({ title, description, href, icon: Icon }, index) => (
            <Reveal3D key={title} delay={(index % 3) * 80} className="h-full">
              <TiltCard
                maxTilt={8}
                className="group panel-surface flex h-full flex-col rounded-[26px] border border-white/10 p-6 hover:-translate-y-1 hover:border-[#d7b57a]/60 hover:shadow-[0_25px_80px_rgba(215,181,122,0.12)]"
              >
                <div className="depth-2 mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d7b57a]/40 bg-[#d7b57a]/12 text-[#f4d79b] transition-transform duration-300 group-hover:scale-110">
                  <Icon size={22} />
                </div>
                <h3 className="depth-1 relative z-10 text-2xl font-semibold text-white">{title}</h3>
                <p className="depth-1 relative z-10 mt-4 flex-1 text-sm leading-7 text-stone-300">
                  {description}
                </p>
                <Link
                  href={href}
                  aria-label={`Explore ${title}`}
                  className="depth-1 relative z-10 mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#f4d79b] transition-colors group-hover:text-white"
                >
                  Explore Service <ArrowUpRight size={16} />
                </Link>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>
      </section>

      <section aria-label="Artificial intelligence engineering" className="bg-[#090c11] py-24">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <SectionIntro
                eyebrow="AI"
                title="INTELLIGENCE, ENGINEERED."
                description="We build AI solutions that move beyond experimentation and into real business operations."
              />
              <Reveal3D delay={100} className="mt-8 flex flex-wrap gap-3">
                {aiCapabilities.map((capability) => (
                  <span
                    key={capability}
                    className="rounded-full border border-[#d7b57a]/30 bg-[#d7b57a]/10 px-3 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#f4d79b] transition-transform duration-300 hover:-translate-y-0.5 hover:border-[#d7b57a]/70"
                  >
                    {capability}
                  </span>
                ))}
              </Reveal3D>
              <Link
                href="/ai-solutions"
                className="btn-gold-3d mt-8 inline-flex items-center gap-2 rounded-full border border-[#d7b57a]/60 bg-[#d7b57a] px-5 py-3 text-sm font-semibold text-[#0a0b0d]"
              >
                Build With AI <ArrowRight size={16} />
              </Link>
            </div>

            <Reveal3D delay={140} className="scene-3d">
              <TiltCard maxTilt={5} className="panel-surface relative overflow-hidden rounded-[28px] border border-white/10 p-6">
                <CyberScene3D
                  variant="neural"
                  className="h-[340px] rounded-[22px] border border-white/10 bg-[#0a0d12]"
                />
              </TiltCard>
            </Reveal3D>
          </div>
        </div>
      </section>

      <section aria-label="Cybersecurity engineering" className="section-shell py-24">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal3D>
            <TiltCard maxTilt={6} className="panel-surface mesh-bg rounded-[28px] border border-white/10 p-6 sm:p-8">
              <div className="depth-1 relative z-10 space-y-6">
                <div className="flex items-center gap-3 text-[#f4d79b]">
                  <ShieldCheck size={24} />
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em]">Cybersecurity</p>
                </div>
                <h2 className="font-display text-4xl font-semibold tracking-tight text-white">
                  SECURITY BY DESIGN.
                </h2>
                <p className="text-stone-300">
                  Position cybersecurity as a core engineering principle rather than an afterthought.
                </p>
                <div className="flex flex-wrap gap-2">
                  {securityCapabilities.map((capability) => (
                    <span
                      key={capability}
                      className="rounded-full border border-white/10 bg-black/25 px-2.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-stone-200 transition-colors hover:border-[#d7b57a]/45"
                    >
                      {capability}
                    </span>
                  ))}
                </div>
                <Link
                  href="/cybersecurity"
                  className="btn-gold-3d inline-flex items-center gap-2 rounded-full border border-[#d7b57a]/60 bg-[#d7b57a] px-5 py-3 text-sm font-semibold text-[#0a0b0d]"
                >
                  Strengthen Your Security <ArrowRight size={16} />
                </Link>
              </div>
            </TiltCard>
          </Reveal3D>

          <Reveal3D delay={120}>
            <TiltCard maxTilt={6} className="rounded-[28px] border border-white/10 bg-[#0d1217]/90 p-6">
              <div className="depth-1 relative z-10">
                <div className="mb-4 flex items-center justify-between gap-3 text-[#f4d79b]">
                  <div className="flex items-center gap-3">
                    <Cpu size={22} />
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em]">
                      3D Defense Matrix
                    </p>
                  </div>
                  <span className="text-xs text-[#f4d79b]">Active</span>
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
      </section>

      <section aria-label="Software engineering lifecycle" className="bg-[#05080b] py-24">
        <div className="section-shell">
          <SectionIntro
            eyebrow="Software Engineering"
            title="FROM CONCEPT TO PRODUCTION."
            description="We support the complete software lifecycle, from discovery and architecture through deployment, optimization, and long-term feature evolution."
          />
          <Reveal3D delay={100} className="mt-12 rounded-[30px] border border-white/10 bg-[#0d1217]/80 p-6 sm:p-8">
            <div className="flex flex-wrap gap-3">
              {softwareLifecycle.map((cycle, index) => (
                <div key={cycle} className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center rounded-full border border-[#d7b57a]/40 bg-[#d7b57a]/10 px-4 py-2 text-sm font-medium text-[#f4d79b] transition-transform duration-300 hover:-translate-y-0.5">
                    {cycle}
                  </span>
                  {index < softwareLifecycle.length - 1 ? (
                    <ArrowRight size={16} className="text-stone-500" />
                  ) : null}
                </div>
              ))}
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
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
          </Reveal3D>
        </div>
      </section>

      <section aria-label="Why Good As Gold" className="section-shell py-24">
        <SectionIntro eyebrow="Why Good As Gold" title="WHY GOOD AS GOLD?" align="center" />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {whyGoodAsGold.map(({ id, title, description }, index) => (
            <Reveal3D key={id} delay={(index % 3) * 80} className="h-full">
              <TiltCard
                maxTilt={8}
                className="panel-surface h-full rounded-[24px] border border-white/10 p-6 hover:border-[#d7b57a]/55"
              >
                <div className="depth-2 mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#d7b57a]">
                  {id}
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

      <section aria-label="Industries served" className="bg-[#090d12] py-24">
        <div className="section-shell">
          <SectionIntro
            eyebrow="Industries"
            title="Built for complex, high-stakes environments."
            description="Technology solutions for FinTech, healthcare, SaaS, and other high-stakes sectors."
            align="center"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
            {industries.map(({ title, description, icon: Icon }, index) => (
              <Reveal3D key={title} delay={(index % 5) * 60} className="h-full">
                <TiltCard
                  maxTilt={9}
                  className="group h-full rounded-[24px] border border-white/10 bg-[#0d1218] p-5 hover:-translate-y-1 hover:border-[#d7b57a]/60"
                >
                  <div className="depth-2 mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#d7b57a]/35 bg-[#d7b57a]/10 text-[#f4d79b] transition-transform duration-300 group-hover:scale-110">
                    <Icon size={18} />
                  </div>
                  <h3 className="depth-1 relative z-10 text-lg font-semibold text-white">{title}</h3>
                  <p className="depth-1 relative z-10 mt-3 text-sm leading-6 text-stone-300">
                    {description}
                  </p>
                </TiltCard>
              </Reveal3D>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#f4d79b] transition-colors hover:text-white"
            >
              Explore industry solutions <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Global delivery presence" className="section-shell py-24">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <SectionIntro
              eyebrow="Global Presence"
              title="GLOBAL THINKING. LOCAL EXECUTION."
              description="We work with organizations and partners across the Americas, Europe, Australia, the Middle East, and Asia-Pacific, with hubs in New York and Kathmandu."
            />
            <Link
              href="/global-presence"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#f4d79b] transition-colors hover:text-white"
            >
              See global delivery <ArrowRight size={16} />
            </Link>
          </div>
          <Reveal3D delay={100}>
            <div className="panel-surface relative overflow-hidden rounded-[28px] border border-white/10 p-6">
              <div
                className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(215,181,122,0.18),transparent_30%)]"
                aria-hidden="true"
              />
              <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {globalMarkets.map((market, index) => (
                  <TiltCard
                    key={market}
                    maxTilt={8}
                    className="rounded-2xl border border-white/10 bg-[#0b0d12] p-4 text-sm font-medium text-stone-200 hover:border-[#d7b57a]/50"
                  >
                    <div className="depth-1 relative z-10 mb-2 flex items-center gap-2 text-[#f4d79b]">
                      <Globe2 size={16} />
                      <span>0{index + 1}</span>
                    </div>
                    <span className="depth-1 relative z-10">{market}</span>
                  </TiltCard>
                ))}
              </div>
            </div>
          </Reveal3D>
        </div>
      </section>

      <section aria-label="Solutions we build" className="bg-[#090d12] py-24">
        <div className="section-shell">
          <SectionIntro eyebrow="What We Build" title="WHAT WE BUILD" align="center" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projectCategories.map((category, index) => (
              <Reveal3D key={category} delay={(index % 3) * 70}>
                <TiltCard
                  maxTilt={7}
                  className="rounded-[22px] border border-white/10 bg-[#0d1217] p-5 text-base font-medium text-stone-200 hover:border-[#d7b57a]/50 hover:text-white"
                >
                  <span className="depth-1 relative z-10 block">{category}</span>
                </TiltCard>
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Operational highlights" className="section-shell py-24">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal3D key={stat.label} delay={index * 70}>
              <TiltCard
                maxTilt={8}
                className="panel-surface rounded-[24px] border border-white/10 p-6 text-center hover:border-[#d7b57a]/50"
              >
                <div className="depth-2 font-display text-2xl font-semibold text-[#f4d79b]">
                  {stat.value}
                </div>
                <div className="depth-1 relative z-10 mt-3 text-xs uppercase tracking-[0.22em] text-stone-300">
                  {stat.label}
                </div>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>
      </section>

      <section aria-label="Frequently asked questions" className="section-shell pb-8">
        <FaqSection
          id="home-faq"
          title="Questions about working with Good As Gold"
          description="A short overview of services, locations, and how to start a conversation."
          faqs={homeFaqs}
        />
      </section>

      <section aria-label="Careers call to action" className="bg-[#090d12] py-24">
        <div className="section-shell">
          <Reveal3D>
            <TiltCard maxTilt={4} className="panel-surface rounded-[28px] border border-white/10 p-6 sm:p-8 lg:p-10">
              <div className="depth-1 relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#d7b57a]">
                    Careers
                  </p>
                  <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight text-white">
                    BUILD WHAT&apos;S NEXT.
                  </h2>
                  <p className="mt-4 text-stone-300">
                    Join a technology organization working across AI, cybersecurity, software engineering, data, and cloud.
                  </p>
                </div>
                <Link
                  href="/careers"
                  className="btn-gold-3d inline-flex items-center gap-2 rounded-full bg-[#d7b57a] px-5 py-3 text-sm font-semibold text-[#0a0b0d]"
                >
                  View Opportunities <ArrowRight size={16} />
                </Link>
              </div>
            </TiltCard>
          </Reveal3D>
        </div>
      </section>
    </main>
  );
}
