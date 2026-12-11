import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#05070a]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.8fr_0.85fr_0.85fr_0.85fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d7b57a]/35 bg-[#11151c] p-1.5">
                <Image
                  src="/images/brand-emblem.png"
                  alt=""
                  width={32}
                  height={32}
                  className="h-6 w-6 object-contain"
                />
              </div>
              <div>
                <div className="text-[0.8rem] font-semibold tracking-[0.34em] text-[#f3efe7]">
                  GOOD AS GOLD
                </div>
                <div className="text-[0.6rem] font-medium uppercase tracking-[0.32em] text-[#d7b57a]">
                  CYBER TECHNOLOGIES INC.
                </div>
              </div>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-7 text-stone-300">
              Pioneering the Future — AI, cybersecurity, software engineering, and global talent built for resilient digital growth.
            </p>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-stone-400">
              Company
            </p>
            <ul className="space-y-3 text-sm text-stone-300">
              <li><Link href="/about" className="transition-colors hover:text-[#f4d79b]">About</Link></li>
              <li><Link href="/leadership" className="transition-colors hover:text-[#f4d79b]">Leadership</Link></li>
              <li><Link href="/global-presence" className="transition-colors hover:text-[#f4d79b]">Global Presence</Link></li>
              <li><Link href="/careers" className="transition-colors hover:text-[#f4d79b]">Careers</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-stone-400">
              Services
            </p>
            <ul className="space-y-3 text-sm text-stone-300">
              <li><Link href="/services" className="transition-colors hover:text-[#f4d79b]">All Services</Link></li>
              <li><Link href="/ai-solutions" className="transition-colors hover:text-[#f4d79b]">AI Solutions</Link></li>
              <li><Link href="/cybersecurity" className="transition-colors hover:text-[#f4d79b]">Cybersecurity</Link></li>
              <li><Link href="/staff-augmentation" className="transition-colors hover:text-[#f4d79b]">Staff Augmentation</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-stone-400">
              Capabilities
            </p>
            <ul className="space-y-3 text-sm text-stone-300">
              <li><Link href="/software-engineering" className="transition-colors hover:text-[#f4d79b]">Software Engineering</Link></li>
              <li><Link href="/data-analytics" className="transition-colors hover:text-[#f4d79b]">Data &amp; Analytics</Link></li>
              <li><Link href="/industries" className="transition-colors hover:text-[#f4d79b]">Industries</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-stone-400">
              Connect
            </p>
            <ul className="space-y-3 text-sm text-stone-300">
              <li><Link href="/contact" className="transition-colors hover:text-[#f4d79b]">Contact</Link></li>
              <li><Link href="/privacy-policy" className="transition-colors hover:text-[#f4d79b]">Privacy Policy</Link></li>
              <li><Link href="/terms" className="transition-colors hover:text-[#f4d79b]">Terms</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-stone-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Good As Gold Cyber Technologies Inc.</p>
          <p>Built for global technology transformation.</p>
        </div>
      </div>
    </footer>
  );
}
