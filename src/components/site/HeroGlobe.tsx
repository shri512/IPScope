import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../../hooks/useInView";

type Point = { x: number; y: number; z: number };

/** Fibonacci-sphere distribution for evenly spaced points on a globe. */
function buildSphere(count: number): Point[] {
  const points: Point[] = [];
  const offset = 2 / count;
  const increment = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i += 1) {
    const y = i * offset - 1 + offset / 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const phi = i * increment;
    points.push({
      x: Math.cos(phi) * r,
      y,
      z: Math.sin(phi) * r,
    });
  }

  return points;
}

/** Connect nearby points into short network spokes for a technical feel. */
function buildLinks(points: Point[]): Array<[number, number]> {
  const links: Array<[number, number]> = [];
  const maxLinksPerPoint = 2;

  for (let i = 0; i < points.length && links.length < 260; i += 1) {
    let made = 0;
    for (let j = i + 1; j < points.length && made < maxLinksPerPoint; j += 1) {
      const a = points[i];
      const b = points[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const dz = a.z - b.z;
      if (dx * dx + dy * dy + dz * dz < 0.012) {
        links.push([i, j]);
        made += 1;
      }
    }
  }

  return links;
}

type HeroGlobeProps = {
  className?: string;
};

/**
 * Canvas globe with orbiting nodes and network arcs. Intentionally dependency
 * free and paused when offscreen or when reduced motion is requested.
 */
export function HeroGlobe({ className = "" }: HeroGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const points = buildSphere(620);
    const links = buildLinks(points);

    let width = 0;
    let height = 0;
    let radius = 0;
    let cx = 0;
    let cy = 0;
    let dpr = 1;
    let rotation = 0;
    let raf = 0;
    let running = true;
    let visible = true;
    let last = performance.now();

    const arcs: Array<{ from: number; to: number; t: number; speed: number }> = [
      { from: 40, to: 300, t: 0.1, speed: 0.006 },
      { from: 120, to: 480, t: 0.55, speed: 0.004 },
      { from: 210, to: 560, t: 0.8, speed: 0.0055 },
      { from: 320, to: 90, t: 0.35, speed: 0.0048 },
    ];

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas!.width = Math.max(1, Math.floor(width * dpr));
      canvas!.height = Math.max(1, Math.floor(height * dpr));
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = width / 2;
      cy = height / 2;
      radius = Math.min(width, height) * 0.34;
    }

    function project(p: Point) {
      // Rotate around the Y axis, then tilt slightly on X.
      const cosY = Math.cos(rotation);
      const sinY = Math.sin(rotation);
      const x = p.x * cosY - p.z * sinY;
      const z = p.x * sinY + p.z * cosY;

      const tilt = -0.35;
      const cosX = Math.cos(tilt);
      const sinX = Math.sin(tilt);
      const y = p.y * cosX - z * sinX;
      const z2 = p.y * sinX + z * cosX;

      const perspective = 1 / (2.4 - z2);
      return {
        x: cx + x * radius * perspective * 2.1,
        y: cy + y * radius * perspective * 2.1,
        depth: z2,
        scale: perspective,
      };
    }

    function drawArc(time: number) {
      for (const arc of arcs) {
        const a = project(points[arc.from % points.length]);
        const b = project(points[arc.to % points.length]);
        if (a.depth < -0.1 || b.depth < -0.1) continue;

        const t = (Math.sin(time * arc.speed + arc.t * Math.PI * 2) + 1) / 2;
        const mx = (a.x + b.x) / 2 + (a.y - b.y) * 0.18;
        const my = (a.y + b.y) / 2 - (b.x - a.x) * 0.18;

        ctx!.beginPath();
        ctx!.moveTo(a.x, a.y);
        ctx!.quadraticCurveTo(mx, my, b.x, b.y);
        ctx!.strokeStyle = "rgba(79, 157, 255, 0.16)";
        ctx!.lineWidth = 1;
        ctx!.stroke();

        // Travelling packet along the curve.
        const px = (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * mx + t * t * b.x;
        const py = (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * my + t * t * b.y;
        ctx!.beginPath();
        ctx!.arc(px, py, 2.1, 0, Math.PI * 2);
        ctx!.fillStyle = "rgba(103, 232, 249, 0.95)";
        ctx!.shadowColor = "rgba(34, 211, 238, 0.9)";
        ctx!.shadowBlur = 8;
        ctx!.fill();
        ctx!.shadowBlur = 0;
      }
    }

    function frame(now: number) {
      if (!running) return;
      const dt = Math.min((now - last) / 16.67, 3);
      last = now;

      ctx!.clearRect(0, 0, width, height);

      // Glow at the core.
      const glow = ctx!.createRadialGradient(cx, cy, 0, cx, cy, radius * 1.5);
      glow.addColorStop(0, "rgba(34, 211, 238, 0.14)");
      glow.addColorStop(0.5, "rgba(79, 124, 255, 0.07)");
      glow.addColorStop(1, "rgba(4, 7, 13, 0)");
      ctx!.fillStyle = glow;
      ctx!.beginPath();
      ctx!.arc(cx, cy, radius * 1.5, 0, Math.PI * 2);
      ctx!.fill();

      if (!reduceMotion) rotation += 0.0022 * dt;

      // Links first (behind dots).
      for (const [i, j] of links) {
        const a = project(points[i]);
        const b = project(points[j]);
        if (a.depth < -0.25 || b.depth < -0.25) continue;
        const alpha = Math.max(0, Math.min(0.3, (a.depth + 0.4) * 0.22));
        ctx!.beginPath();
        ctx!.moveTo(a.x, a.y);
        ctx!.lineTo(b.x, b.y);
        ctx!.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
        ctx!.lineWidth = 0.7;
        ctx!.stroke();
      }

      // Dots.
      for (const p of points) {
        const s = project(p);
        if (s.depth < -0.35) continue;
        const alpha = Math.max(0.08, (s.depth + 0.6) * 0.5);
        const size = Math.max(0.4, 1.5 * s.scale * 2.1);
        ctx!.beginPath();
        ctx!.arc(s.x, s.y, size, 0, Math.PI * 2);
        ctx!.fillStyle =
          s.depth > 0.55
            ? `rgba(103, 232, 249, ${alpha})`
            : `rgba(125, 176, 224, ${alpha * 0.8})`;
        ctx!.fill();
      }

      drawArc(now / 1000);

      raf = requestAnimationFrame(frame);
    }

    resize();
    raf = requestAnimationFrame(frame);

    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    // Pause the animation loop when the canvas is offscreen.
    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          visible = entry.isIntersecting;
          if (visible && !running) {
            running = true;
            last = performance.now();
            raf = requestAnimationFrame(frame);
          } else if (!visible && running) {
            running = false;
            cancelAnimationFrame(raf);
          }
        }
      });
      observer.observe(canvas);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
      void visible;
    };
  }, [reduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden
      role="presentation"
    />
  );
}
