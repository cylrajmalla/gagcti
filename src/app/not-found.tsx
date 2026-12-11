import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Reveal3D } from "@/components/reveal-3d";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you requested could not be found on Good As Gold Cyber Technologies Inc.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="section-shell py-24">
      <Reveal3D priority>
        <div className="panel-surface rounded-[28px] border border-white/10 p-10 text-center">
          <div className="mb-6 flex justify-center">
            <Image
              src="/images/good-as-gold-logo.png"
              alt="Good As Gold Cyber Technologies Inc."
              width={580}
              height={208}
              className="h-14 w-auto object-contain"
            />
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#d7b57a]">404</p>
          <h1 className="font-display mt-4 text-4xl font-semibold text-white sm:text-5xl">
            This page cannot be found.
          </h1>
          <p className="mt-4 text-stone-300">
            The information you’re looking for may have moved.
          </p>
          <Link
            href="/"
            className="btn-gold-3d mt-8 inline-flex items-center justify-center rounded-full bg-[#d7b57a] px-6 py-3 text-sm font-semibold text-[#0a0b0d]"
          >
            Return home
          </Link>
        </div>
      </Reveal3D>
    </main>
  );
}
