"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface DropletConfig {
  id: string;
  side: "left" | "right";
  offsetX: string;
  top: string;
  size: number;
  slideDistance: number;
  duration: number;
  delay: number;
}

const EDGE_DROPLETS: DropletConfig[] = [
  {
    id: "d1",
    side: "left",
    offsetX: "1.25rem",
    top: "10%",
    size: 14,
    slideDistance: 115,
    duration: 11,
    delay: 0,
  },
  {
    id: "d2",
    side: "left",
    offsetX: "3.25rem",
    top: "28%",
    size: 10,
    slideDistance: 85,
    duration: 14,
    delay: 1.5,
  },
  {
    id: "d3",
    side: "left",
    offsetX: "1.75rem",
    top: "56%",
    size: 12,
    slideDistance: 100,
    duration: 12.5,
    delay: 0.7,
  },
  {
    id: "d4",
    side: "right",
    offsetX: "1.35rem",
    top: "14%",
    size: 13,
    slideDistance: 120,
    duration: 10.5,
    delay: 0.4,
  },
  {
    id: "d5",
    side: "right",
    offsetX: "3rem",
    top: "38%",
    size: 11,
    slideDistance: 90,
    duration: 13.5,
    delay: 2.1,
  },
  {
    id: "d6",
    side: "right",
    offsetX: "1.6rem",
    top: "64%",
    size: 15,
    slideDistance: 105,
    duration: 12,
    delay: 1.1,
  },
];

interface CondensationOverlayProps {
  enabled: boolean;
}

export function CondensationOverlay({ enabled }: CondensationOverlayProps) {
  const [isIdle, setIsIdle] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    let timer: number | undefined;

    const resetIdleTimer = () => {
      setIsIdle(false);
      if (timer !== undefined) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        setIsIdle(true);
      }, 10000);
    };

    resetIdleTimer();

    const events: Array<keyof WindowEventMap> = [
      "pointermove",
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
      "wheel",
    ];

    events.forEach((evt) =>
      window.addEventListener(evt, resetIdleTimer, { passive: true })
    );

    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      events.forEach((evt) => window.removeEventListener(evt, resetIdleTimer));
    };
  }, [enabled]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-30 overflow-hidden transition-opacity duration-1000 ${
        isIdle ? "opacity-100" : "opacity-0"
      }`}
    >
      {EDGE_DROPLETS.map((drop) => (
        <motion.div
          key={drop.id}
          style={{
            position: "absolute",
            top: drop.top,
            left: drop.side === "left" ? drop.offsetX : undefined,
            right: drop.side === "right" ? drop.offsetX : undefined,
          }}
          animate={
            isIdle
              ? {
                  y: [0, drop.slideDistance],
                  opacity: [0, 0.78, 0.78, 0],
                }
              : { y: 0, opacity: 0 }
          }
          transition={{
            duration: drop.duration,
            delay: drop.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg
            width={drop.size}
            height={Math.round(drop.size * 1.45)}
            viewBox="0 0 20 29"
            fill="none"
          >
            <defs>
              <radialGradient id={`drop-${drop.id}`} cx="36%" cy="34%" r="65%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.72)" />
                <stop offset="55%" stopColor="rgba(223, 227, 232, 0.24)" />
                <stop offset="100%" stopColor="rgba(214, 0, 28, 0.22)" />
              </radialGradient>
            </defs>
            {/* Teardrop condensation bead */}
            <path
              d="M10 1.5 C10 1.5, 18.5 12, 18.5 18.5 C18.5 23.4, 14.7 27.5, 10 27.5 C5.3 27.5, 1.5 23.4, 1.5 18.5 C1.5 12, 10 1.5, 10 1.5 Z"
              fill={`url(#drop-${drop.id})`}
              stroke="rgba(214, 0, 28, 0.28)"
              strokeWidth="0.9"
            />
            {/* Specular condensation glint */}
            <ellipse
              cx="7.2"
              cy="16.5"
              rx="1.6"
              ry="2.8"
              transform="rotate(-14 7.2 16.5)"
              fill="rgba(255, 255, 255, 0.65)"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
