"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Reveal3DProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  priority?: boolean;
};

export function Reveal3D({
  children,
  className = "",
  delay = 0,
  priority = false,
}: Reveal3DProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  // Default to "ssr" (opacity: 1 in initial SSR HTML) so crawlers, non-JS clients,
  // and Largest Contentful Paint (LCP) never suffer from hidden SSR content.
  const [phase, setPhase] = useState<"ssr" | "hidden" | "visible">("ssr");

  useEffect(() => {
    if (priority) return;
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = node.getBoundingClientRect();
    // Elements already within the initial viewport remain immediately visible for optimal LCP.
    if (rect.top < window.innerHeight * 0.92) {
      return;
    }

    const frameId = requestAnimationFrame(() => {
      setPhase("hidden");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setPhase("visible");
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -28px 0px" }
    );

    observer.observe(node);
    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [priority]);

  return (
    <div
      ref={ref}
      data-reveal={phase}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-3d-block ${className}`}
    >
      {children}
    </div>
  );
}
