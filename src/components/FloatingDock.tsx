"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  User,
  Sparkles,
  Briefcase,
  GraduationCap,
  Mail,
  Moon,
  Sun,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useState } from "react";
import { playClickFizzSound } from "@/lib/sodaAudio";

export type ThemeMode = "silver" | "black";

interface DockItem {
  id: string;
  label: string;
  href: string;
  icon: typeof Home;
}

const DOCK_ITEMS: DockItem[] = [
  { id: "top", label: "Home", href: "#top", icon: Home },
  { id: "about", label: "About", href: "#about", icon: User },
  { id: "skills", label: "Skills", href: "#skills", icon: Sparkles },
  { id: "experience", label: "Experience", href: "#experience", icon: Briefcase },
  { id: "education", label: "Education", href: "#education", icon: GraduationCap },
  { id: "contact", label: "Contact Me", href: "#contact", icon: Mail },
];

interface FloatingDockProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  onProgrammaticScroll?: () => void;
}

export function FloatingDock({
  theme,
  onToggleTheme,
  isMuted,
  onToggleMute,
  onProgrammaticScroll,
}: FloatingDockProps) {
  const [activeId, setActiveId] = useState<string>("top");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollY < 100) {
        setActiveId("top");
        return;
      }

      if (scrollY + viewportHeight >= docHeight - 48) {
        setActiveId("contact");
        return;
      }

      const triggerLine = viewportHeight * 0.38;
      let current = "top";

      for (const item of DOCK_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          current = item.id;
        }
      }

      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: DockItem
  ) => {
    e.preventDefault();
    setActiveId(item.id);
    playClickFizzSound(isMuted);
    onProgrammaticScroll?.();

    if (item.id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const target = document.getElementById(item.id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      aria-label="Primary dock navigation"
      className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-1.5rem)]"
    >
      <div
        className="flex items-center gap-0.5 sm:gap-1 rounded-full border border-[var(--border-strong)] px-1.5 py-1.5 sm:px-2 sm:py-1.5 backdrop-blur-xl shadow-[0_10px_30px_-10px_rgba(214,0,28,0.18)] transition-colors duration-500"
        style={{ backgroundColor: "var(--dock-bg)" }}
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;
          const showLabelOnDesktop = item.id !== "top";

          return (
            <div key={item.id} className="relative flex items-center">
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() => setHoveredId(null)}
                aria-label={item.label}
                aria-current={isActive ? "location" : undefined}
                className="relative flex items-center justify-center gap-1.5 rounded-full px-2 py-1.5 sm:px-3 sm:py-1.5 text-xs font-medium text-crimson transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-crimson"
              >
                {isActive && (
                  <motion.span
                    layoutId="dock-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-[var(--border-strong)]"
                    style={{ backgroundColor: "var(--surface-tint)" }}
                  />
                )}
                <Icon className="relative z-10 h-4 w-4 shrink-0 stroke-[1.75]" />
                {showLabelOnDesktop && (
                  <span className="relative z-10 hidden md:inline whitespace-nowrap font-sans tracking-tight">
                    {item.label}
                  </span>
                )}
              </a>

              {/* Tooltip on small screens (and for Home icon on all screens) */}
              <AnimatePresence>
                {hoveredId === item.id && (
                  <motion.span
                    initial={{ opacity: 0, y: 4, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.96 }}
                    transition={{ duration: 0.14 }}
                    role="tooltip"
                    className={`pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 whitespace-nowrap rounded-full border border-[var(--border-strong)] px-2.5 py-1 font-mono text-[11px] text-crimson shadow-sm ${
                      showLabelOnDesktop ? "md:hidden" : ""
                    }`}
                    style={{ backgroundColor: "var(--tooltip-bg)" }}
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* Thin crimson hairline divider */}
        <span
          aria-hidden="true"
          className="mx-0.5 sm:mx-1 h-4 w-px bg-[var(--border-hairline)] shrink-0"
        />

        {/* Audio mute/unmute speaker toggle */}
        <div className="relative flex items-center">
          <button
            type="button"
            onClick={onToggleMute}
            onMouseEnter={() => setHoveredId("audio")}
            onMouseLeave={() => setHoveredId(null)}
            onFocus={() => setHoveredId("audio")}
            onBlur={() => setHoveredId(null)}
            aria-label={isMuted ? "Unmute soda sound effects" : "Mute soda sound effects"}
            aria-pressed={!isMuted}
            className="relative flex h-8 w-8 items-center justify-center rounded-full text-crimson transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--surface-hover)] focus:outline-none focus-visible:ring-1 focus-visible:ring-crimson"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[1.75]" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[1.75]" />
            )}
          </button>

          <AnimatePresence>
            {hoveredId === "audio" && (
              <motion.span
                initial={{ opacity: 0, y: 4, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.96 }}
                transition={{ duration: 0.14 }}
                role="tooltip"
                className="pointer-events-none absolute bottom-full right-0 mb-2.5 whitespace-nowrap rounded-full border border-[var(--border-strong)] px-2.5 py-1 font-mono text-[11px] text-crimson shadow-sm"
                style={{ backgroundColor: "var(--tooltip-bg)" }}
              >
                {isMuted ? "Unmute SFX" : "Mute SFX"}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Theme toggle button */}
        <div className="relative flex items-center">
          <button
            type="button"
            onClick={onToggleTheme}
            onMouseEnter={() => setHoveredId("theme")}
            onMouseLeave={() => setHoveredId(null)}
            onFocus={() => setHoveredId("theme")}
            onBlur={() => setHoveredId(null)}
            aria-label={
              theme === "silver"
                ? "Switch to Black Mode"
                : "Switch to Silver Mode"
            }
            className="relative flex h-8 w-8 sm:h-8 sm:w-8 items-center justify-center rounded-full text-crimson transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--surface-hover)] focus:outline-none focus-visible:ring-1 focus-visible:ring-crimson"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === "silver" ? (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 30, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center justify-center"
                >
                  <Moon className="h-4 w-4 stroke-[1.75]" />
                </motion.span>
              ) : (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: 30, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -30, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center justify-center"
                >
                  <Sun className="h-4 w-4 stroke-[1.75]" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <AnimatePresence>
            {hoveredId === "theme" && (
              <motion.span
                initial={{ opacity: 0, y: 4, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.96 }}
                transition={{ duration: 0.14 }}
                role="tooltip"
                className="pointer-events-none absolute bottom-full right-0 mb-2.5 whitespace-nowrap rounded-full border border-[var(--border-strong)] px-2.5 py-1 font-mono text-[11px] text-crimson shadow-sm"
                style={{ backgroundColor: "var(--tooltip-bg)" }}
              >
                {theme === "silver" ? "Black Mode" : "Silver Mode"}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
}
