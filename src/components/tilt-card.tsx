"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section" | "li";
  maxTilt?: number;
  glare?: boolean;
};

export function TiltCard({
  children,
  className = "",
  as: Tag = "div",
  maxTilt = 8,
  glare = true,
}: TiltCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<number | null>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const node = cardRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const clientX = event.clientX;
    const clientY = event.clientY;

    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = requestAnimationFrame(() => {
      const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
      const rotateY = (px - 0.5) * (maxTilt * 2);
      const rotateX = (0.5 - py) * (maxTilt * 2);

      node.dataset.tilting = "true";
      node.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
      node.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
      node.style.setProperty("--tz", "8px");
      node.style.setProperty("--pointer-x", `${(px * 100).toFixed(1)}%`);
      node.style.setProperty("--pointer-y", `${(py * 100).toFixed(1)}%`);
      node.style.setProperty("--glare-opacity", glare ? "1" : "0");
    });
  };

  const handlePointerLeave = () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    const node = cardRef.current;
    if (!node) return;
    node.dataset.tilting = "false";
    node.style.setProperty("--rx", "0deg");
    node.style.setProperty("--ry", "0deg");
    node.style.setProperty("--tz", "0px");
    node.style.setProperty("--glare-opacity", "0");
  };

  return (
    <Tag
      ref={(el: HTMLElement | null) => {
        cardRef.current = el;
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`tilt-card-shell ${className}`}
    >
      {glare ? <span className="tilt-card-glare" aria-hidden="true" /> : null}
      {children}
    </Tag>
  );
}
