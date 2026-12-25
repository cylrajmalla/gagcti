import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Reveal3D } from "@/components/reveal-3d";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use",
  description:
    "Review the Terms of Use governing access to goodasgoldtech.com and informational materials published by Good As Gold Cyber Technologies Inc.",
  path: "/terms",
  noIndex: true,
});

const termsBreadcrumbs = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Terms of Use", path: "/terms" },
]);

const termsSections = [
  {
    title: "1. Website Use",
    body: "This website is operated by Good As Gold Cyber Technologies Inc. to provide information about our AI, cybersecurity, software engineering, data, and staff augmentation capabilities. By accessing this site, you agree to use it lawfully and refrain from any activity that disrupts or compromises site security or availability.",
  },
  {
    title: "2. Intellectual Property",
    body: "All branding, graphics, software code, visual assets, and written materials on goodasgoldtech.com are the property of Good As Gold Cyber Technologies Inc. or its licensors and may not be reproduced or redistributed for commercial purposes without prior written consent.",
  },
  {
    title: "3. Professional Engagements",
    body: "Information presented on this website is for general informational purposes and does not constitute a binding service commitment. All client deliverables, service levels, confidentiality obligations, and warranties are governed exclusively by executed Master Services Agreements and Statements of Work.",
  },
  {
    title: "4. Third-Party Services",
    body: "Pages on this website may embed third-party mapping or external links for convenience. Good As Gold Cyber Technologies Inc. is not responsible for the independent privacy practices or content of external websites.",
  },
  {
    title: "5. Contact",
    body: "Questions regarding these Terms of Use may be directed to clients@goodasgoldtech.com.",
  },
];

export default function TermsPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={termsBreadcrumbs} />

      <PageHeader
        eyebrow="Terms"
        title="Terms of use."
        description="Please review the terms governing access to goodasgoldtech.com and informational resources published by Good As Gold Cyber Technologies Inc."
      />

      <div className="mt-14 max-w-3xl space-y-6">
        {termsSections.map((section, index) => (
          <Reveal3D key={section.title} priority={index < 2} delay={index * 60}>
            <section className="panel-surface rounded-[24px] border border-white/10 p-6 sm:p-7">
              <h2 className="text-xl font-semibold text-white">{section.title}</h2>
              <p className="mt-3 text-sm leading-7 text-stone-300">{section.body}</p>
            </section>
          </Reveal3D>
        ))}
      </div>
    </main>
  );
}
