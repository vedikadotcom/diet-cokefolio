"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { playCanCrackSound } from "@/lib/sodaAudio";

interface CanLidPreloaderProps {
  isMuted: boolean;
  onComplete: () => void;
}

export function CanLidPreloader({ isMuted, onComplete }: CanLidPreloaderProps) {
  const [phase, setPhase] = useState<"idle" | "cracking" | "peeling" | "done">(
    "idle"
  );

  // Lock body scroll while the lid curtain is covering the viewport
  useEffect(() => {
    if (phase === "done") return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [phase]);

  const handleCrack = () => {
    if (phase !== "idle") return;
    playCanCrackSound(isMuted);
    setPhase("cracking");

    window.setTimeout(() => {
      setPhase("peeling");
    }, 380);

    window.setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 1050);
  };

  const handleSkip = () => {
    if (phase !== "idle") return;
    setPhase("peeling");
    window.setTimeout(() => {
      setPhase("done");
      onComplete();
    }, 520);
  };

  if (phase === "done") return null;

  return (
    <AnimatePresence>
      <motion.div
        key="can-lid-curtain"
        initial={{ y: "0%" }}
        animate={
          phase === "peeling"
            ? { y: "-105%" }
            : { y: "0%" }
        }
        transition={{
          duration: 0.68,
          ease: [0.77, 0, 0.175, 1],
        }}
        className="fixed inset-0 z-[70] flex flex-col items-center justify-center silver-brushed-bg px-6 select-none border-b-2 border-crimson shadow-[0_24px_60px_rgba(0,0,0,0.16)]"
        role="dialog"
        aria-modal="true"
        aria-label="Crack the tab to open portfolio"
      >
        <div className="flex flex-col items-center text-center">
          <span className="mb-6 font-mono text-[11px] tracking-[0.24em] uppercase text-crimson">
            Vedika Kedar · Portfolio
          </span>

          {/* Interactive Top-Down Silver Can Lid */}
          <button
            type="button"
            onClick={handleCrack}
            aria-label="Click the pull-tab to open portfolio"
            className="group relative flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson cursor-pointer"
          >
            <svg
              viewBox="0 0 260 260"
              className="h-56 w-56 sm:h-64 sm:w-64 drop-shadow-[0_18px_35px_rgba(0,0,0,0.14)] transition-transform duration-300 group-hover:scale-[1.02]"
            >
              <defs>
                {/* Brushed metallic silver aluminum lid */}
                <radialGradient id="lidMetal" cx="42%" cy="36%" r="65%">
                  <stop offset="0%" stopColor="#FAFBFD" />
                  <stop offset="38%" stopColor="#E6E9EE" />
                  <stop offset="72%" stopColor="#CFD5DD" />
                  <stop offset="100%" stopColor="#B8C0CA" />
                </radialGradient>

                <linearGradient id="rimSheen" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="45%" stopColor="#D7DCE3" />
                  <stop offset="100%" stopColor="#9FA8B4" />
                </linearGradient>

                <linearGradient id="tabMetal" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="50%" stopColor="#E2E6EC" />
                  <stop offset="100%" stopColor="#B4BCC6" />
                </linearGradient>
              </defs>

              {/* Outer rolled rim */}
              <circle
                cx="130"
                cy="130"
                r="122"
                fill="url(#rimSheen)"
                stroke="#8D96A3"
                strokeWidth="1.5"
              />

              {/* Inner recessed lid deck */}
              <circle
                cx="130"
                cy="130"
                r="109"
                fill="url(#lidMetal)"
                stroke="#9BA3AF"
                strokeWidth="1.2"
              />

              {/* Concentric stamped aluminum grooves */}
              <circle
                cx="130"
                cy="130"
                r="101"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.65"
                strokeWidth="1"
              />
              <circle
                cx="130"
                cy="130"
                r="92"
                fill="none"
                stroke="#A8B0BC"
                strokeOpacity="0.55"
                strokeWidth="1"
              />

              {/* Crimson hairline accent ring */}
              <circle
                cx="130"
                cy="130"
                r="84"
                fill="none"
                stroke="#D6001C"
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeDasharray="3 5"
              />

              {/* Scored drinking opening (darkens when cracked!) */}
              <motion.path
                d="M106 60 C106 47, 154 47, 154 60 L158 95 C158 106, 146 112, 130 112 C114 112, 102 106, 102 95 Z"
                initial={{ fill: "rgba(210, 216, 224, 0.45)" }}
                animate={
                  phase === "cracking" || phase === "peeling"
                    ? { fill: "#18181B" }
                    : { fill: "rgba(210, 216, 224, 0.45)" }
                }
                transition={{ duration: 0.22 }}
                stroke="#8D96A3"
                strokeWidth="1.5"
              />

              {/* Tiny fizzy bubbles escaping the cracked mouth */}
              {(phase === "cracking" || phase === "peeling") && (
                <g>
                  <motion.circle
                    cx="122"
                    cy="84"
                    r="2.5"
                    fill="#D6001C"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: [0, 0.9, 0], y: -22 }}
                    transition={{ duration: 0.45 }}
                  />
                  <motion.circle
                    cx="136"
                    cy="76"
                    r="3.2"
                    fill="#D6001C"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: [0, 0.85, 0], y: -28 }}
                    transition={{ duration: 0.5, delay: 0.05 }}
                  />
                  <motion.circle
                    cx="129"
                    cy="92"
                    r="2"
                    fill="#F5F6F8"
                    initial={{ opacity: 0, y: 2 }}
                    animate={{ opacity: [0, 0.95, 0], y: -18 }}
                    transition={{ duration: 0.4, delay: 0.08 }}
                  />
                </g>
              )}

              {/* Rotating Pull-Tab pivoted around the center rivet (130, 130) */}
              <motion.g
                style={{ transformOrigin: "130px 130px" }}
                initial={{ rotate: 0 }}
                animate={
                  phase === "cracking" || phase === "peeling"
                    ? { rotate: 90 }
                    : { rotate: 0 }
                }
                transition={{
                  type: "spring",
                  stiffness: 320,
                  damping: 20,
                }}
              >
                {/* Tab shadow */}
                <rect
                  x="109"
                  y="108"
                  width="42"
                  height="88"
                  rx="21"
                  fill="rgba(0,0,0,0.12)"
                  transform="translate(2, 3)"
                />

                {/* Pull-tab outer metallic body */}
                <rect
                  x="109"
                  y="108"
                  width="42"
                  height="88"
                  rx="21"
                  fill="url(#tabMetal)"
                  stroke="#D6001C"
                  strokeWidth="1.8"
                />

                {/* Upper tab finger-cutout (oval) */}
                <ellipse
                  cx="130"
                  cy="168"
                  rx="11"
                  ry="16"
                  fill="#DFE3E8"
                  stroke="#D6001C"
                  strokeWidth="1.4"
                />

                {/* Lower tab punch-hole */}
                <circle
                  cx="130"
                  cy="118"
                  r="6"
                  fill="#DFE3E8"
                  stroke="#8D96A3"
                  strokeWidth="1.2"
                />

                {/* Center aluminum rivet with crimson accent */}
                <circle
                  cx="130"
                  cy="130"
                  r="6.5"
                  fill="#D6001C"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
              </motion.g>
            </svg>
          </button>

          <p className="mt-6 font-serif text-xl sm:text-2xl text-crimson">
            <span className="italic font-normal">Crack</span> the tab to enter
          </p>
          <p className="mt-1.5 font-mono text-[11px] tracking-[0.14em] uppercase text-crimson">
            click pull-tab · audio enabled
          </p>

          <button
            type="button"
            onClick={handleSkip}
            className="mt-6 rounded-full border border-[var(--border-hairline)] px-3.5 py-1 font-mono text-[11px] text-crimson transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-tint)] focus:outline-none focus-visible:ring-1 focus-visible:ring-crimson"
          >
            skip →
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
