"use client";

import { useEffect, useRef } from "react";

type SceneVariant = "globe" | "neural" | "shield";

type CyberScene3DProps = {
  variant?: SceneVariant;
  className?: string;
  compact?: boolean;
  label?: string;
};

type Vec3 = [number, number, number];

type Edge = {
  a: number;
  b: number;
  pulseSpeed: number;
  pulseOffset: number;
  strong?: boolean;
};

function rotate3D([x, y, z]: Vec3, rx: number, ry: number, rz: number): Vec3 {
  // Rotate around Y
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = x * cosY + z * sinY;
  const z1 = -x * sinY + z * cosY;

  // Rotate around X
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  // Rotate around Z
  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);
  const x3 = x1 * cosZ - y2 * sinZ;
  const y3 = x1 * sinZ + y2 * cosZ;

  return [x3, y3, z2];
}

function latLonToVec3(latDeg: number, lonDeg: number, radius = 1): Vec3 {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return [
    radius * Math.cos(lat) * Math.cos(lon),
    -radius * Math.sin(lat),
    radius * Math.cos(lat) * Math.sin(lon),
  ];
}

function buildGeometry(variant: SceneVariant, compact: boolean) {
  const nodes: { pos: Vec3; kind: "core" | "hub" | "lattice" }[] = [];
  const edges: Edge[] = [];
  const arcs: Vec3[][] = [];

  if (variant === "globe") {
    const count = compact ? 64 : 104;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      nodes.push({
        pos: [Math.cos(theta) * r, y, Math.sin(theta) * r],
        kind: "lattice",
      });
    }

    // 5 global delivery hubs: New York, London/Europe, Middle East, Kathmandu, Sydney
    const hubs: Vec3[] = [
      latLonToVec3(40.75, -73.96, 1.03),
      latLonToVec3(51.5, -0.12, 1.03),
      latLonToVec3(25.2, 55.27, 1.03),
      latLonToVec3(27.71, 85.32, 1.03),
      latLonToVec3(-33.86, 151.2, 1.03),
    ];
    const hubStartIndex = nodes.length;
    for (const h of hubs) {
      nodes.push({ pos: h, kind: "hub" });
    }

    // Connect nearby lattice points
    const maxDist = compact ? 0.56 : 0.44;
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = nodes[i].pos[0] - nodes[j].pos[0];
        const dy = nodes[i].pos[1] - nodes[j].pos[1];
        const dz = nodes[i].pos[2] - nodes[j].pos[2];
        const d = Math.hypot(dx, dy, dz);
        if (d < maxDist) {
          edges.push({
            a: i,
            b: j,
            pulseSpeed: 0.35 + ((i * 7 + j) % 9) * 0.04,
            pulseOffset: ((i * 13 + j * 5) % 100) / 100,
          });
        }
      }
    }

    // Elevated 3D great-circle arcs between global hubs
    const pairs: [number, number][] = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [0, 3],
      [1, 3],
    ];
    for (const [ia, ib] of pairs) {
      const a = nodes[hubStartIndex + ia].pos;
      const b = nodes[hubStartIndex + ib].pos;
      const pts: Vec3[] = [];
      const steps = 22;
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const lx = a[0] * (1 - t) + b[0] * t;
        const ly = a[1] * (1 - t) + b[1] * t;
        const lz = a[2] * (1 - t) + b[2] * t;
        const len = Math.hypot(lx, ly, lz) || 1;
        const altitude = 1.03 + Math.sin(t * Math.PI) * 0.24;
        pts.push([(lx / len) * altitude, (ly / len) * altitude, (lz / len) * altitude]);
      }
      arcs.push(pts);
    }
  } else if (variant === "neural") {
    // Inner icosahedron core + outer neural shell
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawCore: Vec3[] = [
      [-1, phi, 0],
      [1, phi, 0],
      [-1, -phi, 0],
      [1, -phi, 0],
      [0, -1, phi],
      [0, 1, phi],
      [0, -1, -phi],
      [0, 1, -phi],
      [phi, 0, -1],
      [phi, 0, 1],
      [-phi, 0, -1],
      [-phi, 0, 1],
    ];
    for (const v of rawCore) {
      const len = Math.hypot(v[0], v[1], v[2]);
      nodes.push({
        pos: [(v[0] / len) * 0.52, (v[1] / len) * 0.52, (v[2] / len) * 0.52],
        kind: "hub",
      });
    }

    // Core edges
    for (let i = 0; i < 12; i++) {
      for (let j = i + 1; j < 12; j++) {
        const dx = nodes[i].pos[0] - nodes[j].pos[0];
        const dy = nodes[i].pos[1] - nodes[j].pos[1];
        const dz = nodes[i].pos[2] - nodes[j].pos[2];
        if (Math.hypot(dx, dy, dz) < 0.62) {
          edges.push({
            a: i,
            b: j,
            pulseSpeed: 0.65,
            pulseOffset: ((i + j) % 10) / 10,
            strong: true,
          });
        }
      }
    }

    // Outer synaptic shell
    const outerCount = compact ? 32 : 46;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < outerCount; i++) {
      const y = 1 - (i / (outerCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const rad = 1.04 + ((i % 3) - 1) * 0.06;
      const idx = nodes.length;
      nodes.push({
        pos: [Math.cos(theta) * r * rad, y * rad, Math.sin(theta) * r * rad],
        kind: i % 5 === 0 ? "hub" : "lattice",
      });

      // Connect each outer node to closest inner core vertex
      let bestCore = 0;
      let bestDist = Infinity;
      for (let c = 0; c < 12; c++) {
        const d = Math.hypot(
          nodes[idx].pos[0] - nodes[c].pos[0],
          nodes[idx].pos[1] - nodes[c].pos[1],
          nodes[idx].pos[2] - nodes[c].pos[2]
        );
        if (d < bestDist) {
          bestDist = d;
          bestCore = c;
        }
      }
      if (i % 2 === 0) {
        edges.push({
          a: bestCore,
          b: idx,
          pulseSpeed: 0.5 + (i % 7) * 0.08,
          pulseOffset: (i % 11) / 11,
          strong: i % 4 === 0,
        });
      }
    }

    // Connect outer neighbors
    for (let i = 12; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const d = Math.hypot(
          nodes[i].pos[0] - nodes[j].pos[0],
          nodes[i].pos[1] - nodes[j].pos[1],
          nodes[i].pos[2] - nodes[j].pos[2]
        );
        if (d < 0.62) {
          edges.push({
            a: i,
            b: j,
            pulseSpeed: 0.4,
            pulseOffset: ((i * 3 + j) % 12) / 12,
          });
        }
      }
    }
  } else {
    // "shield" variant: 3D faceted hexagonal shield + perimeter defense shell
    nodes.push({ pos: [0, -0.95, 0], kind: "hub" }); // Crown
    nodes.push({ pos: [0, 1.02, 0], kind: "hub" }); // Bottom tip
    nodes.push({ pos: [0, 0, 0.36], kind: "core" }); // Front vault core
    nodes.push({ pos: [0, 0, -0.36], kind: "core" }); // Rear vault core

    const tiers = [
      { y: -0.52, r: 0.78, count: 6 },
      { y: 0.14, r: 0.84, count: 6 },
      { y: 0.62, r: 0.48, count: 6 },
    ];
    const tierIndices: number[][] = [];
    for (const tier of tiers) {
      const row: number[] = [];
      for (let i = 0; i < tier.count; i++) {
        const angle = (i / tier.count) * Math.PI * 2;
        row.push(nodes.length);
        nodes.push({
          pos: [Math.cos(angle) * tier.r, tier.y, Math.sin(angle) * tier.r * 0.68],
          kind: i % 2 === 0 ? "hub" : "lattice",
        });
      }
      tierIndices.push(row);
    }

    for (let t = 0; t < tierIndices.length; t++) {
      const row = tierIndices[t];
      for (let i = 0; i < row.length; i++) {
        const curr = row[i];
        const next = row[(i + 1) % row.length];
        edges.push({ a: curr, b: next, pulseSpeed: 0.55, pulseOffset: i / 6, strong: true });
        if (t === 0) {
          edges.push({ a: 0, b: curr, pulseSpeed: 0.48, pulseOffset: i / 6, strong: true });
        }
        if (t === tierIndices.length - 1) {
          edges.push({ a: curr, b: 1, pulseSpeed: 0.48, pulseOffset: i / 6, strong: true });
        }
        if (t < tierIndices.length - 1) {
          edges.push({
            a: curr,
            b: tierIndices[t + 1][i],
            pulseSpeed: 0.6,
            pulseOffset: (i + t) / 8,
            strong: i % 2 === 0,
          });
        }
        if (t === 1) {
          edges.push({ a: 2, b: curr, pulseSpeed: 0.7, pulseOffset: i / 6 });
          edges.push({ a: 3, b: curr, pulseSpeed: 0.7, pulseOffset: (i + 3) / 6 });
        }
      }
    }
  }

  return { nodes, edges, arcs };
}

export function CyberScene3D({
  variant = "globe",
  className = "",
  compact = false,
  label,
}: CyberScene3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const geometry = buildGeometry(variant, compact);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animId: number | null = null;
    let inView = true;

    let yaw = variant === "globe" ? -0.9 : 0.35;
    let pitch = variant === "shield" ? 0.14 : 0.22;
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerSmoothX = 0;
    let pointerSmoothY = 0;
    let isDragging = false;
    let lastDragX = 0;
    let lastDragY = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) renderFrame(0);
    });
    resizeObserver.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (isDragging) {
        const dx = e.clientX - lastDragX;
        const dy = e.clientY - lastDragY;
        yaw += dx * 0.008;
        pitch = Math.max(-0.9, Math.min(0.9, pitch + dy * 0.008));
        lastDragX = e.clientX;
        lastDragY = e.clientY;
        return;
      }
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      pointerTargetX = nx * 0.38;
      pointerTargetY = ny * 0.28;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      container.setPointerCapture?.(e.pointerId);
    };

    const endDrag = (e?: PointerEvent) => {
      isDragging = false;
      if (e) {
        container.releasePointerCapture?.(e.pointerId);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      endDrag(e);
    };

    const onPointerCancel = (e: PointerEvent) => {
      endDrag(e);
    };

    const onPointerLeave = () => {
      isDragging = false;
      pointerTargetX = 0;
      pointerTargetY = 0;
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointercancel", onPointerCancel);
    container.addEventListener("pointerleave", onPointerLeave);

    const fov = 3.2;
    const project = ([x, y, z]: Vec3, radius: number): { x: number; y: number; z: number; scale: number } => {
      const scale = fov / (fov - z * 0.85);
      return {
        x: width * 0.5 + x * radius * scale,
        y: height * 0.5 + y * radius * scale,
        z,
        scale,
      };
    };

    const drawOrbitRing = (rx: number, ry: number, rz: number, ringRadius: number, alpha: number, dashed = false) => {
      const segments = 64;
      ctx.save();
      if (dashed) ctx.setLineDash([4, 6]);
      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
        const a = (i / segments) * Math.PI * 2;
        const pt = rotate3D([Math.cos(a) * 1.24, 0, Math.sin(a) * 1.24], rx, ry, rz);
        const p = project(pt, ringRadius);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = `rgba(215, 181, 122, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    };

    function renderFrame(timeSec: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const baseRadius = Math.min(width, height) * (compact ? 0.36 : 0.34);

      // Ambient radial core glow
      const glow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        baseRadius * 0.08,
        width * 0.5,
        height * 0.5,
        baseRadius * 1.35
      );
      glow.addColorStop(0, "rgba(215, 181, 122, 0.20)");
      glow.addColorStop(0.5, "rgba(215, 181, 122, 0.06)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const rx = pitch + pointerSmoothY;
      const ry = yaw + pointerSmoothX;
      const rz = Math.sin(timeSec * 0.35) * 0.05;

      // Gyroscopic 3D orbital rings
      drawOrbitRing(rx + 1.12, ry * 0.5, timeSec * 0.25, baseRadius, 0.22, false);
      drawOrbitRing(rx - 0.92, -ry * 0.4 + 0.6, -timeSec * 0.18, baseRadius * 1.06, 0.16, true);

      // Transform & project all nodes
      const projected = geometry.nodes.map((n) => {
        const rotated = rotate3D(n.pos, rx, ry, rz);
        return { ...project(rotated, baseRadius), kind: n.kind };
      });

      // Draw 3D edges depth-faded
      for (const edge of geometry.edges) {
        const pa = projected[edge.a];
        const pb = projected[edge.b];
        const avgZ = (pa.z + pb.z) * 0.5;
        const depthAlpha = Math.max(0.05, Math.min(0.65, (avgZ + 1.25) / 2.2));

        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = edge.strong
          ? `rgba(244, 215, 155, ${(depthAlpha * 0.62).toFixed(3)})`
          : `rgba(215, 181, 122, ${(depthAlpha * 0.28).toFixed(3)})`;
        ctx.lineWidth = edge.strong ? 1.25 : 0.8;
        ctx.stroke();

        // Traveling 3D data pulse on strong or selected edges
        if (!reducedMotion && (edge.strong || (edge.a + edge.b) % 5 === 0)) {
          const t = (timeSec * edge.pulseSpeed + edge.pulseOffset) % 1;
          const px = pa.x + (pb.x - pa.x) * t;
          const py = pa.y + (pb.y - pa.y) * t;
          if (avgZ > -0.35) {
            ctx.beginPath();
            ctx.arc(px, py, edge.strong ? 2.1 : 1.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 236, 190, ${(depthAlpha * 0.95).toFixed(3)})`;
            ctx.fill();
          }
        }
      }

      // Draw elevated 3D global flight/signal arcs (for globe variant)
      geometry.arcs.forEach((arc, arcIdx) => {
        const pts = arc.map((p) => project(rotate3D(p, rx, ry, rz), baseRadius));
        if (pts.length === 0) return;
        ctx.beginPath();
        pts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        const midPoint = pts[Math.floor(pts.length / 2)];
        if (!midPoint) return;
        const midZ = midPoint.z;
        const arcAlpha = Math.max(0.12, Math.min(0.78, (midZ + 1.1) / 2.0));
        ctx.strokeStyle = `rgba(244, 215, 155, ${arcAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.35;
        ctx.stroke();

        if (!reducedMotion && pts.length > 1) {
          const prog = ((timeSec * 0.42 + arcIdx * 0.19) % 1) * (pts.length - 1);
          const i0 = Math.min(pts.length - 1, Math.max(0, Math.floor(prog)));
          const i1 = Math.min(pts.length - 1, i0 + 1);
          const start = pts[i0];
          const end = pts[i1];
          if (start && end) {
            const frac = prog - i0;
            const bx = start.x + (end.x - start.x) * frac;
            const by = start.y + (end.y - start.y) * frac;
            const bz = start.z + (end.z - start.z) * frac;
            if (bz > -0.25) {
              ctx.beginPath();
              ctx.arc(bx, by, 2.6, 0, Math.PI * 2);
              ctx.fillStyle = "#fff1c9";
              ctx.fill();
            }
          }
        }
      });

      // Depth-sort nodes back-to-front so foreground beacons pop cleanly in 3D
      const order = projected.map((_, idx) => idx).sort((a, b) => projected[a].z - projected[b].z);
      for (const idx of order) {
        const p = projected[idx];
        const depthAlpha = Math.max(0.14, Math.min(1, (p.z + 1.2) / 2.1));
        const isHub = p.kind === "hub" || p.kind === "core";
        const r = (isHub ? 3.4 : 1.75) * p.scale;

        if (isHub && p.z > -0.2) {
          const pulse = 1 + Math.sin(timeSec * 2.8 + idx) * 0.25;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 2.6 * pulse, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(215, 181, 122, ${(0.18 * depthAlpha).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = isHub
          ? `rgba(252, 232, 184, ${depthAlpha.toFixed(3)})`
          : `rgba(215, 181, 122, ${(depthAlpha * 0.75).toFixed(3)})`;
        ctx.fill();
      }
    }

    let lastTimestamp = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
      lastTimestamp = now;

      if (inView) {
        elapsed += dt;
        if (!isDragging) {
          yaw += dt * (variant === "shield" ? 0.34 : 0.26);
        }
        pointerSmoothX += (pointerTargetX - pointerSmoothX) * 0.08;
        pointerSmoothY += (pointerTargetY - pointerSmoothY) * 0.08;
        try {
          renderFrame(elapsed);
        } catch {
          // Keep the animation loop alive if a single frame fails to draw.
        }
      }
      animId = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    if (reducedMotion) {
      renderFrame(0);
    } else {
      animId = requestAnimationFrame(tick);
    }

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      io.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointercancel", onPointerCancel);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [variant, compact]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={
        label ??
        (variant === "globe"
          ? "Interactive 3D global delivery network visualization"
          : variant === "neural"
            ? "Interactive 3D AI neural architecture visualization"
            : "Interactive 3D cybersecurity shield architecture visualization")
      }
      className={`relative cursor-grab select-none overflow-hidden active:cursor-grabbing ${className}`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-[#d7b57a]/25 bg-[#07090d]/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#f4d79b]/80 backdrop-blur-sm">
        Interactive 3D
      </div>
    </div>
  );
}
