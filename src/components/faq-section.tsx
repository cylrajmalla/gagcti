import { Reveal3D } from "@/components/reveal-3d";
import type { FaqItem } from "@/lib/seo";

type FaqSectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  faqs: FaqItem[];
};

export function FaqSection({
  id = "faq",
  eyebrow = "FAQ",
  title,
  description,
  faqs,
}: FaqSectionProps) {
  return (
    <section className="mt-20" aria-labelledby={`${id}-heading`}>
      <Reveal3D>
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#d7b57a]">
          {eyebrow}
        </p>
        <h2
          id={`${id}-heading`}
          className="font-display mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-4 max-w-3xl text-base leading-7 text-stone-300">{description}</p>
        ) : null}
      </Reveal3D>

      <div className="mt-10 space-y-4">
        {faqs.map((faq, index) => (
          <Reveal3D key={faq.question} delay={index * 50}>
            <details className="group panel-surface rounded-[22px] border border-white/10 p-5 open:border-[#d7b57a]/45 sm:p-6">
              <summary className="cursor-pointer list-none text-lg font-semibold text-white marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#d7b57a]/35 text-sm text-[#f4d79b] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-4 text-sm leading-7 text-stone-300 sm:text-base">{faq.answer}</p>
            </details>
          </Reveal3D>
        ))}
      </div>
    </section>
  );
}
