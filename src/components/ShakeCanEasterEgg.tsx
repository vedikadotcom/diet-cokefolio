"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Maximize2, Minus, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { playClickFizzSound } from "@/lib/sodaAudio";

interface ConfettiBubble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  kind: "crimson" | "silver" | "ring";
  alpha: number;
  decay: number;
}

interface ShakeCanEasterEggProps {
  burstCount: number;
  modalOpen: boolean;
  onCloseModal: () => void;
  isMuted: boolean;
}

export function ShakeCanEasterEgg({
  burstCount,
  modalOpen,
  onCloseModal,
  isMuted,
}: ShakeCanEasterEggProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isMinimized, setIsMinimized] = useState(false);

  // Ensure card opens expanded whenever triggered fresh
  useEffect(() => {
    if (modalOpen) {
      setIsMinimized(false);
    }
  }, [modalOpen, burstCount]);

  // Red-and-silver confetti bubble explosion whenever burstCount increments
  useEffect(() => {
    if (burstCount === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const originX = width / 2;
    const originY = height * 0.52;
    const particles: ConfettiBubble[] = [];

    for (let i = 0; i < 95; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 14;
      const roll = Math.random();
      const kind: ConfettiBubble["kind"] =
        roll < 0.48 ? "crimson" : roll < 0.85 ? "silver" : "ring";

      particles.push({
        x: originX + (Math.random() - 0.5) * 40,
        y: originY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5.5,
        radius: 3 + Math.random() * 6.5,
        kind,
        alpha: 1,
        decay: 0.008 + Math.random() * 0.008,
      });
    }

    let rafId = 0;
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = 0;

      for (const p of particles) {
        if (p.alpha <= 0.01) continue;
        alive += 1;

        p.vx *= 0.978;
        p.vy = p.vy * 0.978 + 0.24;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha = Math.max(0, p.alpha - p.decay);

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        if (p.kind === "crimson") {
          ctx.fillStyle = "#D6001C";
          ctx.fill();
        } else if (p.kind === "silver") {
          const grad = ctx.createRadialGradient(
            p.x - p.radius * 0.3,
            p.y - p.radius * 0.3,
            0.5,
            p.x,
            p.y,
            p.radius
          );
          grad.addColorStop(0, "#FFFFFF");
          grad.addColorStop(0.55, "#DFE3E8");
          grad.addColorStop(1, "#A6B0BC");
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.lineWidth = 0.8;
          ctx.strokeStyle = "rgba(214, 0, 28, 0.35)";
          ctx.stroke();
        } else {
          ctx.lineWidth = 1.6;
          ctx.strokeStyle = "#D6001C";
          ctx.stroke();
        }
        ctx.restore();
      }

      if (alive > 0) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(animate);
    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, width, height);
    };
  }, [burstCount]);

  // Close on Escape key when expanded
  useEffect(() => {
    if (!modalOpen || isMinimized) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen, isMinimized, onCloseModal]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[80]"
      />

      <AnimatePresence mode="wait">
        {modalOpen && !isMinimized && (
          <motion.div
            key="gtm-secret-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onCloseModal}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="secret-gtm-title"
          >
            <motion.div
              key="gtm-secret-card"
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ type: "spring", stiffness: 340, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl border border-white/25 bg-crimson p-6 sm:p-7 text-white shadow-[0_24px_60px_-12px_rgba(0,0,0,0.45)]"
            >
              {/* Card Top Bar: Badge + Minimize + Close */}
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase text-white">
                  <Sparkles className="h-3 w-3 stroke-[1.75]" />
                  <span>You Shook the Can</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      playClickFizzSound(isMuted);
                      setIsMinimized(true);
                    }}
                    aria-label="Minimize card"
                    title="Minimize"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Minus className="h-4 w-4 stroke-[2]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playClickFizzSound(isMuted);
                      onCloseModal();
                    }}
                    aria-label="Close card"
                    title="Close"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <X className="h-4 w-4 stroke-[2]" />
                  </button>
                </div>
              </div>

              <h2
                id="secret-gtm-title"
                className="font-serif text-3xl sm:text-[2rem] leading-tight tracking-tight text-white"
              >
                Hire Me /{" "}
                <span className="italic font-normal">Let&apos;s Talk GTM</span>
              </h2>

              <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-white/95">
                Looks like you love inspecting the details. I&apos;m{" "}
                <span className="font-semibold text-white">
                  {PORTFOLIO_DATA.name}
                </span>{" "}
                — combining Electronics &amp; Telecommunication engineering with a
                Diploma in Computer Engineering, open to internships, technical
                product roles, and GTM collaborations.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <a
                  href={PORTFOLIO_DATA.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playClickFizzSound(isMuted)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 font-mono text-xs font-medium text-crimson transition-transform hover:-translate-y-0.5"
                >
                  <span>view my resume →</span>
                </a>

                {PORTFOLIO_DATA.contact.links.map((link) => {
                  const isMailto = link.href.startsWith("mailto:");
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      target={isMailto ? undefined : "_blank"}
                      rel={isMailto ? undefined : "noopener noreferrer"}
                      onClick={() => playClickFizzSound(isMuted)}
                      className="inline-flex items-center gap-1 rounded-full border border-white/35 bg-white/10 px-3.5 py-2 font-mono text-xs text-white transition-all hover:-translate-y-0.5 hover:bg-white/20"
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Minimized compact red card pill */}
        {modalOpen && isMinimized && (
          <motion.div
            key="gtm-secret-minimized"
            initial={{ opacity: 0, y: -12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[75] flex items-center gap-2 rounded-full border border-white/30 bg-crimson pl-4 pr-2 py-1.5 text-white shadow-[0_14px_34px_-6px_rgba(214,0,28,0.45)]"
          >
            <button
              type="button"
              onClick={() => {
                playClickFizzSound(isMuted);
                setIsMinimized(false);
              }}
              className="flex items-center gap-2 text-left focus:outline-none focus-visible:underline"
              aria-label="Restore Hire Me card"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 stroke-[1.75]" />
              <span className="font-serif text-sm tracking-tight whitespace-nowrap">
                Hire Me / <span className="italic">Let&apos;s Talk GTM</span>
              </span>
              <Maximize2 className="h-3.5 w-3.5 shrink-0 opacity-85 stroke-[1.75]" />
            </button>

            <button
              type="button"
              onClick={() => {
                playClickFizzSound(isMuted);
                onCloseModal();
              }}
              aria-label="Close minimized card"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
            >
              <X className="h-3.5 w-3.5 stroke-[2]" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
