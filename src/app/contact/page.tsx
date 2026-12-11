import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin } from "lucide-react";

import { ContactForm } from "@/components/contact-form";
import { PageHeader } from "@/components/page-header";
import { Reveal3D } from "@/components/reveal-3d";
import { TiltCard } from "@/components/tilt-card";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Good As Gold Cyber Technologies Inc. about AI, cybersecurity, software, data, and digital transformation needs.",
};

const contactOptions = [
  { label: "Global partnership inquiry", value: "partnership@goodasgoldtech.com" },
  { label: "Client inquiry", value: "clients@goodasgoldtech.com" },
  { label: "Careers inquiry", value: "careers@goodasgoldtech.com" },
];

export default function ContactPage() {
  return (
    <main className="section-shell py-16 sm:py-20">
      <PageHeader
        eyebrow="Contact"
        title="LET'S BUILD SOMETHING SIGNIFICANT."
        description="Tell us about your business goals, team priorities, and the challenges you want to solve."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="space-y-4">
          {contactOptions.map(({ label, value }, index) => (
            <Reveal3D key={label} delay={index * 70}>
              <TiltCard
                maxTilt={7}
                className="panel-surface rounded-[24px] border border-white/10 p-5 hover:border-[#d7b57a]/50"
              >
                <div className="depth-1 relative z-10">
                  <div className="mb-2 flex items-center gap-2 text-[#f4d79b]">
                    <Mail size={16} />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em]">
                      {label}
                    </span>
                  </div>
                  <a
                    href={`mailto:${value}`}
                    className="text-sm text-stone-200 underline-offset-4 transition-colors hover:text-[#f4d79b] hover:underline"
                  >
                    {value}
                  </a>
                </div>
              </TiltCard>
            </Reveal3D>
          ))}

          <Reveal3D delay={220}>
            <TiltCard
              maxTilt={7}
              className="panel-surface rounded-[24px] border border-white/10 p-5 hover:border-[#d7b57a]/50"
            >
              <div className="depth-1 relative z-10">
                <div className="mb-2 flex items-center gap-2 text-[#f4d79b]">
                  <MapPin size={16} />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.24em]">
                    Global engagement
                  </span>
                </div>
                <p className="text-sm text-stone-200">
                  Serving organizations across the Americas, Europe, Australia, the Middle East, and Asia-Pacific from offices in New York and Kathmandu.
                </p>
              </div>
            </TiltCard>
          </Reveal3D>
        </div>

        <Reveal3D delay={120}>
          <Suspense
            fallback={
              <div className="panel-surface h-[520px] animate-pulse rounded-[28px] border border-white/10 p-6 sm:p-8" />
            }
          >
            <ContactForm />
          </Suspense>
        </Reveal3D>
      </div>
    </main>
  );
}
