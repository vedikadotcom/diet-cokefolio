"use client";

import { useEffect, useRef } from "react";

interface FizzBubble {
  x: number;
  y: number;
  radius: number;
  vy: number;
  wobblePhase: number;
  wobbleSpeed: number;
  age: number;
  maxAge: number;
}

export function FizzCursorTrail() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const bubbles: FizzBubble[] = [];
    let lastX = 0;
    let lastY = 0;
    let lastMoveTime = 0;
    let lastSpawnTime = 0;
    let hoverTargetActive = false;
    let hoverX = 0;
    let hoverY = 0;
    let rafId = 0;

    const spawnBubbles = (cx: number, cy: number, count: number) => {
      if (bubbles.length > 90) return;
      for (let i = 0; i < count; i++) {
        bubbles.push({
          x: cx + (Math.random() - 0.5) * 18,
          y: cy + (Math.random() - 0.5) * 10,
          // Diameter 2px–4px => radius 1px–2px
          radius: 1 + Math.random() * 1,
          vy: -(0.75 + Math.random() * 0.85),
          wobblePhase: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.08 + Math.random() * 0.08,
          age: 0,
          maxAge: 28 + Math.floor(Math.random() * 22),
        });
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;

      const now = performance.now();
      const target = e.target as Element | null;
      const isResumeHover = Boolean(
        target?.closest('[data-fizz-target="true"]')
      );
      hoverTargetActive = isResumeHover;
      hoverX = e.clientX;
      hoverY = e.clientY;

      if (lastMoveTime > 0) {
        const dt = Math.max(now - lastMoveTime, 8);
        const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
        const speed = dist / dt; // px per ms

        const canSpawn = now - lastSpawnTime > (isResumeHover ? 55 : 48);
        if (canSpawn && (speed > 0.45 || isResumeHover)) {
          const count = 2 + Math.floor(Math.random() * 2); // 2-3 bubbles
          spawnBubbles(e.clientX, e.clientY, count);
          lastSpawnTime = now;
        }
      }

      lastX = e.clientX;
      lastY = e.clientY;
      lastMoveTime = now;
    };

    // Gentle continuous carbonation while cursor stays hovered on resume pill
    const hoverInterval = window.setInterval(() => {
      if (!hoverTargetActive) return;
      spawnBubbles(hoverX, hoverY, 2);
    }, 220);

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.age += 1;
        if (b.age >= b.maxAge) {
          bubbles.splice(i, 1);
          continue;
        }

        const progress = b.age / b.maxAge;
        b.y += b.vy;
        b.wobblePhase += b.wobbleSpeed;
        const drawX = b.x + Math.sin(b.wobblePhase) * 1.4;

        // Slight expansion + pop at the end of life
        const isPopping = progress > 0.82;
        const drawRadius = isPopping
          ? b.radius * (1 + (progress - 0.82) * 3.2)
          : b.radius;
        const alpha = isPopping
          ? Math.max(0, (1 - progress) / 0.18) * 0.72
          : Math.min(1, progress * 4) * 0.72;

        ctx.beginPath();
        ctx.arc(drawX, b.y, drawRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(214, 0, 28, ${alpha * 0.12})`;
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = `rgba(214, 0, 28, ${alpha})`;
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.clearInterval(hoverInterval);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55]"
    />
  );
}
