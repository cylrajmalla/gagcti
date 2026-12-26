import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Clock3, ShieldCheck, Users, Zap } from "lucide-react";

import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { RelatedLinks } from "@/components/related-links";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import {
  engagementModels,
  staffCapabilityDetails,
  staffFaqs,
  staffRelatedLinks,
} from "@/data/page-content";
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildPageMetadata,
  buildServiceSchema,
} from "@/lib/seo";

const pageTitle = "IT Staff Augmentation & Dedicated Teams | Good As Gold";
const pageDescription =
  "IT staff augmentation with skilled engineers for AI, security, software, and data teams. Scale delivery up or down without changing your core team.";

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/staff-augmentation",
  absoluteTitle: true,
  keywords: [
    "IT staff augmentation",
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
    name: "IT Staff Augmentation & Dedicated Teams",
    serviceType: "IT Staff Augmentation",
    description: pageDescription,
    path: "/staff-augmentation",
    capabilities: offerings.map((offering) => offering.title),
  }),
  buildFaqPageSchema(staffFaqs, "/staff-augmentation"),
];

const onboardingSteps = [
  {
    title: "Scope the need",
    description:
      "We clarify the skills, seniority, duration, and collaboration hours required. The goal is a match to the work, not a generic seat to fill.",
  },
  {
    title: "Confirm access and practices",
    description:
      "Onboarding covers repositories, environments, communication tools, code review, and the security expectations of your organization.",
  },
  {
    title: "Start with a defined first delivery",
    description:
      "Specialists begin with a concrete slice of work so context is built through contribution. Your team keeps product ownership and day-to-day direction.",
  },
  {
    title: "Adjust capacity as the roadmap changes",
    description:
      "When the initiative grows or stabilizes, the engagement can add people, change the mix of skills, or reduce capacity without restructuring your core team.",
  },
];

export default function StaffAugmentationPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={staffSchemas} />

      <PageHeader
        eyebrow="Technology talent that fits your pace."
        title="IT Staff Augmentation: Technology Talent That Fits Your Pace"
        description="We provide highly skilled engineering and technology professionals to extend internal teams and accelerate delivery with minimal friction."
      />

      <Reveal3D className="mt-10 max-w-4xl space-y-5 text-base leading-7 text-stone-300">
        <p>
          Good As Gold provides IT staff augmentation for organizations that need skilled engineers
          without changing the core team. Specialists can join AI, cybersecurity, software, and data
          workstreams, either as individual contributors or as part of a dedicated group. You keep
          product ownership. We supply people who can work in your tools, follow your rituals, and
          contribute at the pace the roadmap requires.
        </p>
        <p>
          Staff augmentation is useful when hiring would take too long, when a program needs a
          specialist skill, or when capacity should rise and fall with delivery. It is also a way to
          support a transformation, a security program, or a platform build while internal leaders
          remain accountable for architecture and priorities.
        </p>
      </Reveal3D>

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

      <section className="mt-20" aria-labelledby="staff-capabilities-heading">
        <Reveal3D>
          <h2
            id="staff-capabilities-heading"
            className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            How augmented teams contribute
          </h2>
        </Reveal3D>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {staffCapabilityDetails.map((capability, index) => (
            <Reveal3D key={capability.title} delay={index * 70} className="h-full">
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

      <section className="mt-20" aria-labelledby="staff-engagement-heading">
        <Reveal3D>
          <h2
            id="staff-engagement-heading"
            className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Engagement models
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-stone-300">
            Choose the model that matches how much ownership and capacity you want to keep in-house.
            The same skills can be delivered as augmentation, a dedicated team, or a scoped project.
          </p>
        </Reveal3D>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {engagementModels.map((model, index) => (
            <Reveal3D key={model.title} delay={index * 70} className="h-full">
              <TiltCard
                maxTilt={7}
                className="panel-surface h-full rounded-[24px] border border-white/10 p-6 hover:border-[#d7b57a]/55"
              >
                <h3 className="depth-1 relative z-10 text-xl font-semibold text-white">{model.title}</h3>
                <p className="depth-1 relative z-10 mt-4 text-sm leading-7 text-stone-300">
                  {model.description}
                </p>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>
      </section>

      <section className="mt-20" aria-labelledby="staff-onboarding-heading">
        <Reveal3D>
          <h2
            id="staff-onboarding-heading"
            className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Onboarding flow
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-stone-300">
            Onboarding is designed to make specialists productive inside your process. Access,
            context, and the first delivery are agreed before the engagement scales.
          </p>
        </Reveal3D>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {onboardingSteps.map((step, index) => (
            <Reveal3D key={step.title} delay={index * 60} className="h-full">
              <TiltCard
                maxTilt={6}
                className="panel-surface h-full rounded-[24px] border border-white/10 p-6 hover:border-[#d7b57a]/55"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#d7b57a]">
                  Step 0{index + 1}
                </p>
                <h3 className="depth-1 relative z-10 mt-3 text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="depth-1 relative z-10 mt-4 text-sm leading-7 text-stone-300">
                  {step.description}
                </p>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>
      </section>

      <section className="mt-20" aria-labelledby="staff-collaboration-heading">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal3D>
            <div className="h-full rounded-[28px] border border-white/10 bg-[#090d12] p-8">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d7b57a]/35 bg-[#d7b57a]/10 text-[#f4d79b]">
                <Clock3 size={20} />
              </div>
              <h2
                id="staff-collaboration-heading"
                className="font-display text-3xl font-semibold text-white"
              >
                Time-zone collaboration
              </h2>
              <p className="mt-5 text-base leading-7 text-stone-300">
                We work with organizations across the Americas, Europe, Australia, the Middle East,
                and Asia-Pacific. Collaboration uses overlapping hours where they exist, written
                handoffs where they do not, and a cadence that respects the client’s working day.
                Delivery is coordinated from our hubs in New York and Kathmandu. More detail on
                regional delivery is on the{" "}
                <Link
                  href="/global-presence"
                  className="text-[#f4d79b] underline-offset-4 hover:underline"
                >
                  Global Presence
                </Link>{" "}
                page.
              </p>
            </div>
          </Reveal3D>
          <Reveal3D delay={80}>
            <div className="h-full rounded-[28px] border border-white/10 bg-[#090d12] p-8">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d7b57a]/35 bg-[#d7b57a]/10 text-[#f4d79b]">
                <ShieldCheck size={20} />
              </div>
              <h2 className="font-display text-3xl font-semibold text-white">
                Quality and security practices
              </h2>
              <p className="mt-5 text-base leading-7 text-stone-300">
                Augmented engineers follow the client’s access, review, and security practices.
                Credentials are granted for the work required, and sensitive systems are handled
                according to the controls your organization already uses. Quality expectations
                include readable work, participation in review, and documentation that the internal
                team can continue after the engagement changes. Security-minded delivery is part of
                how we staff AI, software, and data roles, not a separate afterthought.
              </p>
            </div>
          </Reveal3D>
        </div>
      </section>

      <Reveal3D className="mt-16">
        <div className="rounded-[28px] border border-white/10 bg-[#090d12] p-8">
          <h2 className="font-display text-3xl font-semibold text-white">
            Designed for high-velocity environments.
          </h2>
          <p className="mt-5 max-w-3xl text-stone-300">
            Whether you need to augment a team for a digital transformation initiative, support a
            software roadmap, or bring specialized expertise into a cybersecurity or AI program, we
            provide professionals who can integrate quickly and contribute with confidence. Related
            delivery pages include{" "}
            <Link href="/ai-solutions" className="text-[#f4d79b] underline-offset-4 hover:underline">
              AI solutions
            </Link>
            ,{" "}
            <Link href="/cybersecurity" className="text-[#f4d79b] underline-offset-4 hover:underline">
              cybersecurity
            </Link>
            ,{" "}
            <Link
              href="/software-engineering"
              className="text-[#f4d79b] underline-offset-4 hover:underline"
            >
              software engineering
            </Link>
            ,{" "}
            <Link href="/data-analytics" className="text-[#f4d79b] underline-offset-4 hover:underline">
              data and analytics
            </Link>
            , and{" "}
            <Link href="/industries" className="text-[#f4d79b] underline-offset-4 hover:underline">
              industries
            </Link>
            .
          </p>
        </div>
      </Reveal3D>

      <RelatedLinks
        id="staff-related"
        title="Related services and industries"
        description="Staff augmentation is most effective when it is matched to the service line and sector the internal team already serves."
        links={staffRelatedLinks}
      />

      <FaqSection
        title="IT staff augmentation questions"
        description="Answers about engagement models, onboarding, time zones, and quality practices."
        faqs={staffFaqs}
      />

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
