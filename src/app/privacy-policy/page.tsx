import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Reveal3D } from "@/components/reveal-3d";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Review how Good As Gold Cyber Technologies Inc. collects, safeguards, and processes contact and inquiry information across goodasgoldtech.com.",
  path: "/privacy-policy",
  noIndex: true,
});

const privacyBreadcrumbs = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Privacy Policy", path: "/privacy-policy" },
]);

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you contact Good As Gold Cyber Technologies Inc. through our website, apply for a role, or initiate a client or partnership inquiry, we collect the business contact details and project context you voluntarily submit (such as your name, work email, organization, country, and inquiry message), along with standard server diagnostics necessary to keep our digital properties secure and reliable.",
  },
  {
    title: "2. How We Use Information",
    body: "We use submitted information strictly to respond to inquiries, evaluate potential engagements or job applications, deliver requested technology services, maintain security monitoring, and comply with applicable legal obligations. We do not sell personal information to third parties.",
  },
  {
    title: "3. Security by Design",
    body: "Consistent with our cybersecurity practice, we apply administrative, technical, and organizational safeguards designed to protect business and personal information against unauthorized access, alteration, or disclosure.",
  },
  {
    title: "4. International Operations",
    body: "Good As Gold Cyber Technologies Inc. operates across the United States (425 East 53rd Street, New York, NY 10022), Nepal (Gyaneshwor, Kathmandu), and global partner regions. Authorized personnel process inquiry information only as needed to fulfill your request.",
  },
  {
    title: "5. Your Choices & Contact",
    body: "You may request access to, correction of, or deletion of contact information you have submitted by reaching out to clients@goodasgoldtech.com.",
  },
  {
    title: "6. Third-Party Services",
    body: "Office maps on this website are provided by Galli Maps (gallimap.com). When a map loads, that provider may receive technical data such as your IP address, browser information, and the page requested. When you submit the contact form, our email delivery provider receives the information you submit, along with related technical data such as IP address, so the inquiry can be delivered to our team.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <JsonLd data={privacyBreadcrumbs} />

      <PageHeader
        eyebrow="Privacy Policy"
        title="Responsible stewardship of your information."
        description="Good As Gold Cyber Technologies Inc. is committed to transparency, security, and privacy across our website and global technology engagements."
      />

      <div className="mt-14 max-w-3xl space-y-6">
        {sections.map((section, index) => (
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
