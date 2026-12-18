"use client";

import { motion, MotionConfig } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { playCanShakeSound, playClickFizzSound } from "@/lib/sodaAudio";
import { CanLidPreloader } from "./CanLidPreloader";
import { CondensationOverlay } from "./CondensationOverlay";
import { FizzCursorTrail } from "./FizzCursorTrail";
import { FloatingDock, ThemeMode } from "./FloatingDock";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { SectionBlock } from "./SectionBlock";
import { ShakeCanEasterEgg } from "./ShakeCanEasterEgg";
import { SocialIconsDock } from "./SocialIconsDock";

const THEME_STORAGE_KEY = "vedika-dietcoke-theme";
const MUTE_STORAGE_KEY = "vedika-dietcoke-muted";

export function PortfolioView() {
  const [theme, setTheme] = useState<ThemeMode>("silver");
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [preloaderDone, setPreloaderDone] = useState<boolean>(false);
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const [burstCount, setBurstCount] = useState<number>(0);
  const [secretModalOpen, setSecretModalOpen] = useState<boolean>(false);

  const nameClicksRef = useRef<number[]>([]);
  const programmaticScrollUntilRef = useRef<number>(0);
  const shakeCooldownUntilRef = useRef<number>(0);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "black" || saved === "silver") {
        setTheme(saved);
        document.documentElement.setAttribute("data-theme", saved);
      }
      const savedMute = window.localStorage.getItem(MUTE_STORAGE_KEY);
      if (savedMute === "true") {
        setIsMuted(true);
      }
    } catch {
      // Ignore storage access issues
    }
  }, []);

  const toggleTheme = () => {
    const next: ThemeMode = theme === "silver" ? "black" : "silver";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage access issues
    }
  };

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    if (!next) {
      playClickFizzSound(false);
    }
    try {
      window.localStorage.setItem(MUTE_STORAGE_KEY, String(next));
    } catch {
      // Ignore storage access issues
    }
  };

  const triggerShakeEasterEgg = useCallback(() => {
    const now = performance.now();
    if (now < shakeCooldownUntilRef.current || secretModalOpen) return;
    shakeCooldownUntilRef.current = now + 2200;

    playCanShakeSound(isMuted);
    setIsShaking(true);
    setBurstCount((c) => c + 1);

    window.setTimeout(() => {
      setIsShaking(false);
      setSecretModalOpen(true);
    }, 650);
  }, [isMuted, secretModalOpen]);

  // Trigger 1: Rapidly scroll up and down 3 times
  useEffect(() => {
    if (!preloaderDone) return;

    let lastY = window.scrollY;
    let lastDir: "up" | "down" | null = null;
    let legDelta = 0;
    let reversalTimestamps: number[] = [];

    const handleScroll = () => {
      const now = performance.now();
      if (now < programmaticScrollUntilRef.current || secretModalOpen) {
        lastY = window.scrollY;
        return;
      }

      const currentY = window.scrollY;
      const diff = currentY - lastY;
      lastY = currentY;
      if (Math.abs(diff) < 2) return;

      const dir: "up" | "down" = diff > 0 ? "down" : "up";
      if (lastDir === null) {
        lastDir = dir;
        legDelta = Math.abs(diff);
        return;
      }

      if (dir === lastDir) {
        legDelta += Math.abs(diff);
        return;
      }

      // Count a direction reversal once the previous leg moved meaningfully (>= 22px)
      if (legDelta >= 22) {
        reversalTimestamps = reversalTimestamps.filter((t) => now - t < 2600);
        reversalTimestamps.push(now);
        if (reversalTimestamps.length >= 5) {
          reversalTimestamps = [];
          triggerShakeEasterEgg();
        }
      }

      lastDir = dir;
      legDelta = Math.abs(diff);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [preloaderDone, secretModalOpen, triggerShakeEasterEgg]);

  // Trigger 2: Click "Vedika Kedar" 5 times
  const handleNameClick = () => {
    const now = performance.now();
    const recent = nameClicksRef.current.filter((t) => now - t < 3000);
    recent.push(now);
    nameClicksRef.current = recent;

    if (recent.length >= 5) {
      nameClicksRef.current = [];
      triggerShakeEasterEgg();
    }
  };

  const handleProgrammaticScroll = () => {
    programmaticScrollUntilRef.current = performance.now() + 850;
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* "Crack the Tab" Brushed Silver Can Lid Preloader */}
      {!preloaderDone && (
        <CanLidPreloader
          isMuted={isMuted}
          onComplete={() => setPreloaderDone(true)}
        />
      )}

      {/* Micro-Carbonation Cursor Trail */}
      <FizzCursorTrail />

      {/* Idle 10s Edge Condensation Droplets */}
      <CondensationOverlay enabled={preloaderDone && !secretModalOpen} />

      {/* "Shake the Can" Confetti Explosion & Secret GTM Modal */}
      <ShakeCanEasterEgg
        burstCount={burstCount}
        modalOpen={secretModalOpen}
        onCloseModal={() => setSecretModalOpen(false)}
        isMuted={isMuted}
      />

      <div
        id="top"
        className={`relative min-h-screen w-full text-crimson ${
          isShaking ? "animate-can-shake" : ""
        }`}
      >
      {/* Background Layer 1: Brushed Metallic Silver (#F5F6F8 to #DFE3E8) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-20 silver-brushed-bg"
      />

      {/* Background Layer 2: Matte Deep Black (#09090B) smooth crossfade */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 -z-10 bg-matte-black transition-opacity duration-500 ease-out ${
          theme === "black" ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Top Crimson Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* Centered Single-Column Content */}
      <main className="mx-auto w-full max-w-2xl px-5 sm:px-8 pt-20 sm:pt-28 pb-28 sm:pb-32">
        {/* Hero */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="pb-14 sm:pb-16"
        >
          <h1
            onClick={handleNameClick}
            className="font-serif text-5xl sm:text-6xl md:text-[4.25rem] leading-[1.02] tracking-tight text-crimson cursor-pointer select-none"
          >
            <span className="italic font-normal">
              {PORTFOLIO_DATA.firstName}
            </span>{" "}
            <span className="font-semibold">{PORTFOLIO_DATA.lastName}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-crimson">
            {PORTFOLIO_DATA.tagline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <motion.a
              href={PORTFOLIO_DATA.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-fizz-target="true"
              onClick={() => playClickFizzSound(isMuted)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 font-mono text-xs sm:text-sm tracking-tight text-crimson transition-colors duration-200 hover:bg-[var(--surface-hover)] focus:outline-none focus-visible:ring-1 focus-visible:ring-crimson"
              style={{ backgroundColor: "var(--surface-tint)" }}
            >
              <span>{PORTFOLIO_DATA.resumeLabel}</span>
            </motion.a>
          </div>
        </motion.header>

        {/* Sections Stack */}
        <div className="space-y-14 sm:space-y-16">
          {/* 01 / About */}
          <SectionBlock
            id="about"
            index={PORTFOLIO_DATA.about.index}
            title={PORTFOLIO_DATA.about.title}
          >
            {PORTFOLIO_DATA.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base sm:text-[17px] leading-[1.75] text-crimson"
              >
                {paragraph}
              </p>
            ))}
          </SectionBlock>

          {/* 02 / Skills */}
          <SectionBlock
            id="skills"
            index={PORTFOLIO_DATA.skills.index}
            title={PORTFOLIO_DATA.skills.title}
          >
            <div className="space-y-6">
              {PORTFOLIO_DATA.skills.groups.map((group, idx) => (
                <div key={group.label ?? idx} className="space-y-3">
                  {group.label && (
                    <h3 className="font-mono text-xs tracking-[0.16em] uppercase text-crimson">
                      {group.label}
                    </h3>
                  )}
                  <ul className="flex flex-wrap gap-2.5">
                    {group.items.map((skill) => (
                      <motion.li
                        key={skill}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.16 }}
                        className="rounded-full border border-[var(--border-hairline)] px-4 py-1.5 text-sm font-medium text-crimson transition-colors duration-200 hover:border-[var(--border-strong)] hover:bg-[var(--surface-tint)]"
                      >
                        {skill}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </SectionBlock>

          {/* 03 / Experience */}
          <SectionBlock
            id="experience"
            index={PORTFOLIO_DATA.experience.index}
            title={PORTFOLIO_DATA.experience.title}
          >
            {PORTFOLIO_DATA.experience.entries.length > 0 ? (
              <ol className="space-y-4">
                {PORTFOLIO_DATA.experience.entries.map((entry, idx) => (
                  <li
                    key={`${entry.organization}-${idx}`}
                    className="rounded-2xl border border-[var(--border-hairline)] p-5 sm:p-6 transition-colors duration-200 hover:border-[var(--border-strong)]"
                  >
                    <h3 className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-crimson">
                      {entry.role}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs tracking-wide text-crimson">
                      {entry.organization} · {entry.period} · {entry.location}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {entry.highlights.map((item, itemIdx) => (
                        <li
                          key={itemIdx}
                          className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-crimson"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-crimson"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            ) : (
              <div
                className="rounded-2xl border border-[var(--border-hairline)] p-5 sm:p-6 transition-colors duration-300"
                style={{ backgroundColor: "var(--surface-tint)" }}
              >
                <div className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-crimson">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-crimson" />
                  <span>Current Academic Focus</span>
                </div>
                <p className="text-base sm:text-[17px] leading-[1.75] text-crimson">
                  {PORTFOLIO_DATA.experience.currentFocus}
                </p>
              </div>
            )}
          </SectionBlock>

          {/* 04 / Education */}
          <SectionBlock
            id="education"
            index={PORTFOLIO_DATA.education.index}
            title={PORTFOLIO_DATA.education.title}
          >
            <ol className="space-y-4">
              {PORTFOLIO_DATA.education.entries.map((edu) => (
                <li
                  key={edu.institution}
                  className="rounded-2xl border border-[var(--border-hairline)] p-5 sm:p-6 transition-colors duration-200 hover:border-[var(--border-strong)]"
                >
                  <span className="inline-block rounded-full border border-[var(--border-hairline)] px-2.5 py-0.5 font-mono text-[11px] tracking-wider text-crimson">
                    {edu.period}
                  </span>
                  <h3 className="mt-3 font-serif text-xl sm:text-2xl font-medium tracking-tight text-crimson">
                    {edu.institution}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-crimson">
                    {edu.credential}
                  </p>
                </li>
              ))}
            </ol>
          </SectionBlock>

          {/* 05 / Contact */}
          <SectionBlock
            id="contact"
            index={PORTFOLIO_DATA.contact.index}
            title={PORTFOLIO_DATA.contact.title}
          >
            <p className="text-base sm:text-[17px] leading-relaxed text-crimson">
              {PORTFOLIO_DATA.contact.intro}
            </p>

            <SocialIconsDock
              links={PORTFOLIO_DATA.contact.links}
              isMuted={isMuted}
            />
          </SectionBlock>
        </div>

        {/* Static Page Footer */}
        <footer className="mt-16 sm:mt-20 border-t border-[var(--border-hairline)] pt-8 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-crimson">
          <p className="font-serif text-lg">
            <span className="italic font-normal">
              {PORTFOLIO_DATA.firstName}
            </span>{" "}
            <span className="font-semibold">{PORTFOLIO_DATA.lastName}</span>
          </p>
          <p className="font-mono text-xs tracking-wide">
            {PORTFOLIO_DATA.footer.copyright}
          </p>
        </footer>
      </main>

      {/* Sticky Floating Bottom Pill Dock */}
      <FloatingDock
        theme={theme}
        onToggleTheme={toggleTheme}
        isMuted={isMuted}
        onToggleMute={toggleMute}
        onProgrammaticScroll={handleProgrammaticScroll}
      />
      </div>
    </MotionConfig>
  );
}
