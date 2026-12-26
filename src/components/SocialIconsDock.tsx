"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { ContactLink, SocialPlatform } from "@/data/portfolio";
import { playClickFizzSound } from "@/lib/sodaAudio";

function BrandAppIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "gmail":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11 sm:h-12 sm:w-12">
          <rect
            x="2"
            y="2"
            width="44"
            height="44"
            rx="11"
            fill="#F8F9FA"
            stroke="#E5E7EB"
            strokeWidth="1"
          />
          {/* Left blue pillar */}
          <path
            d="M10 18.6V33.5C10 34.9 11.1 36 12.5 36H16V23.2L10 18.6Z"
            fill="#4285F4"
          />
          {/* Right green pillar */}
          <path
            d="M32 23.2V36H35.5C36.9 36 38 34.9 38 33.5V18.6L32 23.2Z"
            fill="#34A853"
          />
          {/* Right yellow shoulder */}
          <path
            d="M32 14.5V23.2L38 18.6V15.4C38 12.6 34.8 11 32.6 12.7L32 14.5Z"
            fill="#FBBC05"
          />
          {/* Center red M */}
          <path
            d="M16 23.2V14.5L24 20.6L32 14.5V23.2L24 29.3L16 23.2Z"
            fill="#EA4335"
          />
          {/* Left dark-red shoulder */}
          <path
            d="M10 15.4V18.6L16 23.2V14.5L15.4 12.7C13.2 11 10 12.6 10 15.4Z"
            fill="#C5221F"
          />
        </svg>
      );

    case "instagram":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11 sm:h-12 sm:w-12">
          <defs>
            <linearGradient
              id="ig-grad"
              x1="6"
              y1="42"
              x2="42"
              y2="6"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FEDA75" />
              <stop offset="28%" stopColor="#FA7E1E" />
              <stop offset="56%" stopColor="#D62976" />
              <stop offset="82%" stopColor="#962FBF" />
              <stop offset="100%" stopColor="#4F5BD5" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="44" height="44" rx="11" fill="url(#ig-grad)" />
          <rect
            x="11"
            y="11"
            width="26"
            height="26"
            rx="7.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
          />
          <circle
            cx="24"
            cy="24"
            r="6.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
          />
          <circle cx="31.8" cy="16.2" r="1.8" fill="#FFFFFF" />
        </svg>
      );

    case "x":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11 sm:h-12 sm:w-12">
          <defs>
            <linearGradient
              id="x-bg"
              x1="0"
              y1="0"
              x2="48"
              y2="48"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#262629" />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="44" height="44" rx="11" fill="url(#x-bg)" />
          <path
            d="M14.2 13.5H20.6L25.1 20.1L30.8 13.5H33.9L26.5 22.1L34.4 34.5H28L23.1 27.3L16.8 34.5H13.7L21.7 25.3L14.2 13.5ZM18.1 15.6L29.1 32.4H30.8L19.8 15.6H18.1Z"
            fill="#F4F4F5"
          />
        </svg>
      );

    case "spotify":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11 sm:h-12 sm:w-12">
          <rect x="2" y="2" width="44" height="44" rx="11" fill="#121214" />
          <circle cx="24" cy="24" r="15.5" fill="#1ED760" />
          <path
            d="M15.8 19.6C21.2 18 28 18.3 32.8 21.1"
            fill="none"
            stroke="#121214"
            strokeWidth="2.7"
            strokeLinecap="round"
          />
          <path
            d="M17.1 24.4C21.6 23.1 27.1 23.4 31.1 25.7"
            fill="none"
            stroke="#121214"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M18.4 29C22 28 26.2 28.2 29.4 30.1"
            fill="none"
            stroke="#121214"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case "linkedin":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11 sm:h-12 sm:w-12">
          <rect x="2" y="2" width="44" height="44" rx="11" fill="#0A66C2" />
          <circle cx="15.6" cy="15.8" r="2.7" fill="#FFFFFF" />
          <rect x="13.2" y="20.4" width="4.8" height="14.4" rx="1" fill="#FFFFFF" />
          <path
            d="M21.4 20.4H26V22.5C26.9 21 28.6 19.9 31 19.9C34.9 19.9 36.6 22.3 36.6 26.5V34.8H31.8V27.4C31.8 25.4 31.2 24.1 29.3 24.1C27.4 24.1 26.2 25.4 26.2 27.5V34.8H21.4V20.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "github":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11 sm:h-12 sm:w-12">
          <defs>
            <linearGradient
              id="gh-bg"
              x1="0"
              y1="0"
              x2="48"
              y2="48"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#24292F" />
              <stop offset="100%" stopColor="#0D1117" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="44" height="44" rx="11" fill="url(#gh-bg)" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M24 10.5C16.268 10.5 10 16.768 10 24.5C10 30.688 14.012 35.932 19.575 37.785C20.275 37.913 20.531 37.482 20.531 37.113C20.531 36.78 20.519 35.899 20.513 34.73C16.618 35.576 15.796 32.852 15.796 32.852C15.16 31.236 14.242 30.805 14.242 30.805C12.971 29.937 14.338 29.955 14.338 29.955C15.743 30.054 16.482 31.398 16.482 31.398C17.73 33.536 19.758 32.919 20.556 32.561C20.683 31.656 21.045 31.04 21.445 30.69C18.336 30.337 15.068 29.135 15.068 23.776C15.068 22.249 15.613 21.001 16.508 20.023C16.364 19.67 15.884 18.248 16.645 16.322C16.645 16.322 17.819 15.946 20.495 17.758C21.611 17.448 22.808 17.293 24 17.287C25.192 17.293 26.389 17.448 27.507 17.758C30.181 15.946 31.353 16.322 31.353 16.322C32.116 18.248 31.636 19.67 31.492 20.023C32.389 21.001 32.93 22.249 32.93 23.776C32.93 29.148 29.656 30.333 26.539 30.68C27.041 31.112 27.489 31.967 27.489 33.275C27.489 35.149 27.472 36.662 27.472 37.113C27.472 37.485 27.724 37.92 28.434 37.783C33.992 35.927 38 30.686 38 24.5C38 16.768 31.732 10.5 24 10.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "medium":
      return (
        <svg viewBox="0 0 48 48" className="h-11 w-11 sm:h-12 sm:w-12">
          <rect x="2" y="2" width="44" height="44" rx="11" fill="#141416" />
          <circle cx="16.2" cy="24" r="6.8" fill="#FFFFFF" />
          <ellipse cx="27.2" cy="24" rx="3.4" ry="6.4" fill="#FFFFFF" />
          <ellipse cx="33.4" cy="24" rx="1.4" ry="5.8" fill="#FFFFFF" />
        </svg>
      );
  }
}

interface SocialIconsDockProps {
  links: readonly ContactLink[];
  isMuted: boolean;
}

export function SocialIconsDock({ links, isMuted }: SocialIconsDockProps) {
  const [activeLink, setActiveLink] = useState<ContactLink | null>(null);

  return (
    <div className="space-y-4 pt-2">
      {/* Horizontal Frosted Pill Dock (app-icon tile style) */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="inline-flex max-w-full flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 rounded-[1.75rem] border border-[var(--border-hairline)] p-2.5 sm:p-3.5 backdrop-blur-xl shadow-[0_14px_34px_-14px_rgba(214,0,28,0.2)]"
        style={{ backgroundColor: "var(--dock-bg)" }}
      >
        {links.map((link, idx) => {
          const isActive = activeLink?.id === link.id;
          const isMailto = link.href.startsWith("mailto:");
          return (
            <div key={link.id} className="relative flex flex-col items-center">
              <motion.a
                href={link.href}
                target={isMailto ? undefined : "_blank"}
                rel={isMailto ? undefined : "noopener noreferrer"}
                aria-label={`${link.name} (${link.handle})`}
                onClick={() => playClickFizzSound(isMuted)}
                onMouseEnter={() => setActiveLink(link)}
                onMouseLeave={() => setActiveLink(null)}
                onFocus={() => setActiveLink(link)}
                onBlur={() => setActiveLink(null)}
                initial={{ opacity: 0, y: 10, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="group relative flex items-center justify-center rounded-2xl bg-white/95 p-1.5 shadow-[0_6px_16px_-4px_rgba(0,0,0,0.18)] ring-1 ring-black/5 transition-shadow duration-200 hover:shadow-[0_14px_24px_-6px_rgba(214,0,28,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
              >
                <BrandAppIcon platform={link.id} />
              </motion.a>

              {/* Floating name tooltip */}
              <AnimatePresence>
                {isActive && (
                  <motion.span
                    initial={{ opacity: 0, y: 5, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.94 }}
                    transition={{ duration: 0.14 }}
                    role="tooltip"
                    className="pointer-events-none absolute -top-9 z-20 whitespace-nowrap rounded-full border border-[var(--border-strong)] px-2.5 py-0.5 font-mono text-[11px] text-crimson shadow-sm"
                    style={{ backgroundColor: "var(--tooltip-bg)" }}
                  >
                    {link.name}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </motion.div>

      {/* Minimal animated channel preview / status line below the icons */}
      <div className="min-h-[28px] flex items-center">
        <AnimatePresence mode="wait">
          {activeLink ? (
            <motion.div
              key={activeLink.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-3.5 py-1 font-mono text-xs text-crimson"
              style={{ backgroundColor: "var(--surface-tint)" }}
            >
              <span className="font-semibold">{activeLink.name}</span>
              <span aria-hidden="true">·</span>
              <span>{activeLink.handle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" />
            </motion.div>
          ) : (
            <motion.div
              key="idle-prompt"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="inline-flex items-center gap-2 font-mono text-xs text-crimson"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-crimson opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-crimson" />
              </span>
              <span>Select any channel above to connect</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
