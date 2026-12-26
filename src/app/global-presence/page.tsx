import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe2, MapPin } from "lucide-react";

import { CyberScene3D } from "@/components/cyber-scene-3d";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";
import { globalMarkets } from "@/data/site-content";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

const pageTitle = "Global Technology Delivery Partner | Good As Gold";
const pageDescription =
  "A global technology delivery partner for the Americas, Europe, Australia, the Middle East, and Asia-Pacific, with teams in New York and Kathmandu.";

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/global-presence",
  absoluteTitle: true,
  keywords: [
    "global technology delivery partner",
    "international software delivery",
    "Americas Europe APAC technology partner",
    "New York and Kathmandu technology teams",
  ],
});

const globalPresenceSchemas = [
  buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Global Presence", path: "/global-presence" },
  ]),
];

const regionalNotes = [
  {
    market: "Americas",
    description:
      "Work with organizations in the Americas is coordinated with attention to North American business hours and the operating practices of distributed product and engineering teams. Engagements often combine stakeholder collaboration from New York with delivery capacity that can extend coverage across the working day.",
  },
  {
    market: "Europe",
    description:
      "European collaboration typically needs overlap with both morning and afternoon windows, plus clear written handoffs. We plan workshops, reviews, and release communication so decisions are not waiting on a single time zone.",
  },
  {
    market: "Australia",
    description:
      "Australia sits at a different point in the global day. Delivery planning accounts for that offset with asynchronous updates, scheduled overlap where it matters, and documentation that lets local stakeholders review progress without waiting for a live meeting.",
  },
  {
    market: "Middle East",
    description:
      "Middle East engagements often sit between European and Asian working hours. We structure collaboration around the client’s week and working day, with enough overlap for decisions and enough written context for work that continues outside that window.",
  },
  {
    market: "Asia-Pacific",
    description:
      "Asia-Pacific delivery benefits from the Kathmandu hub and from teams accustomed to working across regional offsets. The model supports both local collaboration and follow-the-sun handoff with stakeholders in other regions.",
  },
];

export default function GlobalPresencePage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={globalPresenceSchemas} />

      <PageHeader
        eyebrow="Global Thinking. Local Execution."
        title="Global Technology Delivery: Global Thinking, Local Execution"
        description="Good As Gold Cyber Technologies Inc. collaborates with organizations and partners across the Americas, Europe, Australia, the Middle East, and Asia-Pacific."
      />

      <Reveal3D className="mt-10 max-w-4xl space-y-5 text-base leading-7 text-stone-300">
        <p>
          Good As Gold is a global technology delivery partner. We help organizations build,
          secure, and modernize systems while collaborating across regions. Delivery is organized
          around the client’s priorities, with engineering, security, data, and AI work coordinated
          from hubs in New York and Kathmandu. The aim is global thinking with local execution:
          architecture and communication that fit international business, and day-to-day work that
          respects the client’s operating context.
        </p>
        <p>
          Regional delivery is a collaboration model. Stakeholders need a partner who can join
          planning conversations, keep work moving across time zones, and hand over systems that
          internal teams can operate. We do that through agreed overlap hours, written status,
          shared repositories, and a delivery cadence that matches the engagement, whether the work
          is a project, a dedicated team, or{" "}
          <Link
            href="/staff-augmentation"
            className="text-[#f4d79b] underline-offset-4 hover:underline"
          >
            staff augmentation
          </Link>
          .
        </p>
      </Reveal3D>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <Reveal3D priority>
          <TiltCard maxTilt={5} className="panel-surface relative overflow-hidden rounded-[28px] border border-white/10 p-6">
            <div
              className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(215,181,122,0.16),transparent_30%)]"
              aria-hidden="true"
            />
            <CyberScene3D
              variant="globe"
              className="h-[420px] rounded-[22px] border border-white/10 bg-[radial-gradient(circle_at_center,_rgba(17,27,36,0.9),rgba(10,11,15,0.98))]"
            />
          </TiltCard>
        </Reveal3D>

        <div className="grid gap-4 sm:grid-cols-2">
          {globalMarkets.map((market, index) => (
            <Reveal3D key={market} priority delay={index * 70}>
              <TiltCard
                maxTilt={8}
                className="rounded-[24px] border border-white/10 bg-[#0d1218] p-5 hover:border-[#d7b57a]/55"
              >
                <div className="depth-2 mb-3 flex items-center gap-2 text-[#f4d79b]">
                  <Globe2 size={16} />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em]">
                    0{index + 1}
                  </span>
                </div>
                <h2 className="depth-1 relative z-10 text-xl font-semibold text-white">{market}</h2>
              </TiltCard>
            </Reveal3D>
          ))}

          <Reveal3D priority delay={350}>
            <Link
              href="/contact?service=Global+Partnership"
              className="flex h-full flex-col justify-between rounded-[24px] border border-[#d7b57a]/35 bg-[#d7b57a]/10 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d7b57a]/70"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f4d79b]">
                Partner With Us
              </span>
              <span className="mt-3 inline-flex items-center gap-2 text-lg font-semibold text-white">
                Start a Global Engagement <ArrowRight size={16} />
              </span>
            </Link>
          </Reveal3D>
        </div>
      </div>

      <section className="mt-20" aria-labelledby="regional-delivery-heading">
        <Reveal3D>
          <h2
            id="regional-delivery-heading"
            className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Regional delivery and time-zone collaboration
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-stone-300">
            Each region has a different working day. We plan communication, reviews, and handoffs so
            progress does not depend on everyone being online at once.
          </p>
        </Reveal3D>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {regionalNotes.map((region, index) => (
            <Reveal3D key={region.market} delay={index * 60} className="h-full">
              <TiltCard
                maxTilt={6}
                className="panel-surface h-full rounded-[24px] border border-white/10 p-6 hover:border-[#d7b57a]/55"
              >
                <h3 className="depth-1 relative z-10 text-xl font-semibold text-white">
                  {region.market}
                </h3>
                <p className="depth-1 relative z-10 mt-4 text-sm leading-7 text-stone-300">
                  {region.description}
                </p>
              </TiltCard>
            </Reveal3D>
          ))}
        </div>
      </section>

      <section className="mt-20" aria-labelledby="hub-locations-heading">
        <Reveal3D>
          <h2
            id="hub-locations-heading"
            className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Hub locations
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-stone-300">
            Good As Gold operates from two hubs already listed in our company information: New York
            and Kathmandu. These locations support client collaboration and engineering delivery
            across the five regions we serve.
          </p>
        </Reveal3D>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Reveal3D>
            <div className="rounded-[24px] border border-white/10 bg-[#090d12] p-6">
              <div className="mb-3 flex items-center gap-2 text-[#f4d79b]">
                <MapPin size={16} />
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em]">
                  US Headquarters
                </span>
              </div>
              <h3 className="text-xl font-semibold text-white">New York</h3>
              <p className="mt-3 text-sm leading-7 text-stone-300">
                425 East 53rd Street, New York, NY 10022. The New York hub supports client
                collaboration for organizations in the Americas and provides a coordination point for
                global programs.
              </p>
            </div>
          </Reveal3D>
          <Reveal3D delay={80}>
            <div className="rounded-[24px] border border-white/10 bg-[#090d12] p-6">
              <div className="mb-3 flex items-center gap-2 text-[#f4d79b]">
                <MapPin size={16} />
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em]">
                  Nepal Office
                </span>
              </div>
              <h3 className="text-xl font-semibold text-white">Kathmandu</h3>
              <p className="mt-3 text-sm leading-7 text-stone-300">
                Gyaneshwor, Kathmandu. The Kathmandu hub supports engineering operations and
                collaboration with organizations across Asia-Pacific and other regions that need
                extended delivery coverage.
              </p>
            </div>
          </Reveal3D>
        </div>
      </section>

      <section className="mt-20" aria-labelledby="delivery-model-heading">
        <Reveal3D>
          <div className="rounded-[28px] border border-white/10 bg-[#090d12] p-8">
            <h2
              id="delivery-model-heading"
              className="font-display text-3xl font-semibold text-white"
            >
              Delivery model
            </h2>
            <div className="mt-6 space-y-4 text-base leading-7 text-stone-300">
              <p>
                Global delivery uses the same engagement models as our other services: project
                delivery, dedicated teams, and staff augmentation. A project has a defined outcome
                and handover. A dedicated team stays with the roadmap. Augmentation adds specialists
                to an internal group. In every case, communication, access, and security practices
                are agreed at the start so distributed work remains accountable.
              </p>
              <p>
                The services delivered through this model include{" "}
                <Link href="/ai-solutions" className="text-[#f4d79b] underline-offset-4 hover:underline">
                  AI and LLM development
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
                , and{" "}
                <Link href="/data-analytics" className="text-[#f4d79b] underline-offset-4 hover:underline">
                  data and analytics
                </Link>
                . Sector context is on the{" "}
                <Link href="/industries" className="text-[#f4d79b] underline-offset-4 hover:underline">
                  industries
                </Link>{" "}
                page, and office details are on{" "}
                <Link href="/about" className="text-[#f4d79b] underline-offset-4 hover:underline">
                  About
                </Link>
                .
              </p>
            </div>
          </div>
        </Reveal3D>
      </section>
    </main>
  );
}
