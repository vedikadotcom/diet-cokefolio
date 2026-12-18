"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionBlockProps {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}

export function SectionBlock({ id, index, title, children }: SectionBlockProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-20 border-t border-[var(--border-hairline)] pt-10 sm:pt-12"
    >
      {/* Single-column vertical alignment: heading on top, content directly below */}
      <header className="mb-6">
        <span className="block font-mono text-xs tracking-[0.2em] uppercase text-crimson">
          {index} /
        </span>
        <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-crimson">
          <span className="italic font-normal">{title}</span>
        </h2>
      </header>

      <div className="space-y-5">{children}</div>
    </motion.section>
  );
}
