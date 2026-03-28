"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";

const skillGroups = [
  { label: "Languages", skills: ["Python", "TypeScript", "Java", "Go"] },
  { label: "Backend", skills: ["Flask", "FastAPI", "REST APIs", "SQLAlchemy"] },
  { label: "Cloud & Edge", skills: ["Cloudflare Workers", "AWS basics"] },
  { label: "AI / Agents", skills: ["Claude API", "MCP", "LangChain"] },
  { label: "Tools", skills: ["Git", "Linux", "Docker", "Wrangler", "uv"] },
];

export default function About() {
  return (
    <section id="about" className="py-28 px-6 bg-surface scroll-mt-16">
      <div className="max-w-4xl mx-auto">
        {/* Section label */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="text-xs font-medium tracking-[0.16em] uppercase text-muted mb-10"
        >
          About
        </motion.p>

        {/* Two-column layout — each column is its own stagger group */}
        <div className="grid gap-16 md:grid-cols-2 items-start">
          {/* Left — bio */}
          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.h2
              variants={fadeUp}
              className="font-serif text-[clamp(1.8rem,4vw,2.4rem)] text-text mb-7 leading-tight text-balance"
            >
              Builder at heart,
              <br />
              engineer by training.
            </motion.h2>

            <motion.div
              variants={staggerContainer(0.08)}
              className="space-y-4 text-sm text-muted leading-relaxed"
            >
              <motion.p variants={fadeUp}>
                I&apos;m a graduate student at Stevens Institute of Technology
                pursuing an MS in Computer Science, with a focus on backend
                systems, cloud infrastructure, and AI-native applications. I
                care about building things that are reliable, well-reasoned,
                and grounded in how computers actually work — not just things
                that run.
              </motion.p>
              <motion.p variants={fadeUp}>
                Outside of work I&apos;m a rock climber, and I&apos;ve started
                channeling that directly into what I build — my AI Climbing
                Session Planner is a project born from genuine need, using
                Cloudflare Workers and the Claude API to generate intelligent
                training plans at the edge. It&apos;s an example of how I
                approach side projects: real problems, real stacks.
              </motion.p>
              <motion.p variants={fadeUp}>
                My philosophy is intentional, foundational learning over
                surface-level exposure. I&apos;d rather deeply understand one
                system than skim ten frameworks.
              </motion.p>
            </motion.div>
          </motion.div>

          {/* Right — skills grid */}
          <motion.div
            variants={staggerContainer(0.07)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-5"
          >
            {skillGroups.map((group) => (
              <motion.div key={group.label} variants={fadeUp}>
                <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-muted/60 mb-2">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-pill text-xs font-medium bg-bg border border-border/60 text-text hover:bg-accent hover:border-accent hover:text-black transition-colors duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
