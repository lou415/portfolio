"use client";

import { motion } from "framer-motion";
import { heroContainer, heroItem } from "@/lib/motion";
import Terminal from "@/components/Terminal";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 md:px-12 lg:px-20 bg-surface">
      {/* CSS-keyframe blob */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="blob-animate absolute left-1/3 top-1/2 h-[560px] w-[560px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(216,90,48,0.07) 0%, rgba(180,178,169,0.04) 50%, transparent 72%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      {/* Letter-by-letter name — animates once on load, stays permanently */}
      <motion.div
        aria-label="Luis Fernando Ortega"
        className="absolute top-24 inset-x-0 flex justify-center"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
        }}
      >
        {"Luis Fernando Ortega".split("").map((char, i) => (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, x: -10 },
              show: { opacity: 1, x: 0, transition: { duration: 0.22, ease: "easeOut" } },
            }}
            className="font-serif text-[clamp(2.6rem,6vw,4.2rem)] leading-none text-accent"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.div>

      <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-20 py-24 md:py-0">

        {/* ── Left column: text content ── */}
        <motion.div
          className="flex-1 min-w-0"
          variants={heroContainer}
          initial="hidden"
          animate="show"
        >
          <motion.p
            variants={heroItem}
            className="mb-5 text-sm font-sans font-medium tracking-[0.18em] uppercase text-muted"
          >
            Software Engineer · MS CS @ Stevens
          </motion.p>

          <motion.h1
            variants={heroItem}
            className="font-serif text-[clamp(2.6rem,6vw,4.2rem)] leading-[1.08] tracking-tight text-text mb-6 text-balance"
          >
            Building things
            <br />
            that{" "}
            <span className="text-accent italic">matter.</span>
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="max-w-md text-base text-muted leading-relaxed mb-10"
          >
            I build backend systems, cloud-native APIs, and AI-powered
            applications — focused on correctness, performance, and systems
            that scale.
          </motion.p>

          <motion.div variants={heroItem} className="flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex items-center px-5 py-2.5 rounded-pill bg-text text-bg text-sm font-medium hover:bg-text/80 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              View My Work
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-5 py-2.5 rounded-pill border border-border text-text text-sm font-medium hover:border-text hover:bg-surface transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              Resume <span className="text-muted">↗</span>
            </a>
          </motion.div>
        </motion.div>

        {/* ── Right column: terminal ── */}
        <motion.div
          className="hidden md:block flex-1 min-w-0 w-full"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
        >
          <Terminal />
        </motion.div>

      </div>
    </section>
  );
}
