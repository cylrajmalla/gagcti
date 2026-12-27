import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal3D } from "@/components/reveal-3d";

export type RelatedLink = {
  href: string;
  label: string;
  description: string;
};

type RelatedLinksProps = {
  id?: string;
  title: string;
  description?: string;
  links: RelatedLink[];
};

export function RelatedLinks({
  id = "related",
  title,
  description,
  links,
}: RelatedLinksProps) {
  return (
    <section className="mt-20" aria-labelledby={`${id}-heading`}>
      <Reveal3D>
        <h2
          id={`${id}-heading`}
          className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-4 max-w-3xl text-base leading-7 text-stone-300">{description}</p>
        ) : null}
      </Reveal3D>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {links.map((link) => (
          <Reveal3D key={link.href}>
            <Link
              href={link.href}
              className="group flex h-full flex-col rounded-[22px] border border-white/10 bg-[#0d1217] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d7b57a]/60"
            >
              <span className="text-lg font-semibold text-white">{link.label}</span>
              <span className="mt-3 flex-1 text-sm leading-6 text-stone-300">{link.description}</span>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#f4d79b] group-hover:text-white">
                Explore <ArrowRight size={16} />
              </span>
            </Link>
          </Reveal3D>
        ))}
      </div>
    </section>
  );
}
