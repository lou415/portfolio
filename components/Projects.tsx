"use client";

import { motion } from "framer-motion";
import { ExternalLink, Lock } from "lucide-react";
import { fadeUp, staggerContainer } from "@/lib/motion";

function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

interface Project {
  name: string;
  description: string;
  note?: string;
  stack: string[];
  github?: string;
  live?: string;
  locked?: boolean;
}

const projects: Project[] = [
  {
    name: "AI Climbing Session Planner",
    description:
      "Built and deployed an AI-powered training agent on Cloudflare's Agents SDK and Workers platform. Integrates the Claude API to generate personalized session plans based on user-defined goals, grade, weaknesses, and injury history. Features persistent state management for context-aware multi-run conversations without repetition.",
    stack: ["Cloudflare Workers", "Claude API", "TypeScript", "React"],
    github: "https://github.com/lou415/cf_ai_climbing-session-planner",
  },
  {
    name: "REST API Backend @ Intrusion",
    description:
      "Developed a production REST API interfacing with a custom Python script hosted on a company Linux server via PuTTY and Paramiko, increasing data visibility by 20%. Used Flask for lightweight architecture, SQLAlchemy for database management, and pydantic to enforce data integrity across live network security ingestion pipelines.",
    note: "* Code retained by company for security reasons.",
    stack: ["Python", "Flask", "SQLAlchemy", "Paramiko", "Linux"],
  },
  {
    name: "Object Detection Research",
    description:
      "Collaborated with a team of 5 on an undergraduate capstone researching object-detection algorithms for agriculture, traffic, and civilian use cases. Developed interview protocols for SMEs, optimized data collection processes, and presented findings to a non-technical audience at the annual INFO Science showcase.",
    stack: ["Python", "Computer Vision", "Research"],
  },
  {
    name: "ClimbingApp",
    description: "Coming soon.",
    stack: [],
    locked: true,
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4, transition: { duration: 0.2, ease: "easeOut" } }}
      className="group flex flex-col p-6 rounded-lg bg-surface shadow-card border border-border/40 hover:shadow-[0_6px_28px_rgba(44,44,42,0.11)] transition-shadow duration-300 h-full"
    >
      {/* Tags */}
      <div className="flex flex-wrap justify-center gap-1.5 mb-4 min-h-[28px]">
        {project.locked ? (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-pill text-[11px] font-medium bg-border/30 text-muted">
            <Lock size={10} /> Locked
          </span>
        ) : (
          project.stack.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-pill text-[11px] font-medium bg-accent/8 border border-accent/25 text-accent text-center"
            >
              {tag}
            </span>
          ))
        )}
      </div>

      <h3 className="font-serif text-lg text-text mb-1.5 leading-snug">
        {project.name}
      </h3>

      <div className="flex-1 mb-5">
        <p className="text-sm text-muted leading-relaxed">
          {project.description}
        </p>
        {project.note && (
          <p className="mt-3 text-xs text-accent">{project.note}</p>
        )}
      </div>

      {!project.locked && (
        <div className="flex items-center gap-4">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-text transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              aria-label="GitHub"
            >
              <GitHubIcon size={16} />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-text transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
              aria-label="Live site"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="py-28 px-6 scroll-mt-16">
      <div className="max-w-3xl mx-auto">
        {/* Section header */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-medium tracking-[0.16em] uppercase text-muted mb-3"
          >
            Work
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-serif text-[clamp(1.8rem,4vw,2.6rem)] text-text mb-12 text-balance"
          >
            Selected work
          </motion.h2>
        </motion.div>

        {/*
          Staggered 2-col grid:
          Even cards (0, 2) sit at normal row height.
          Odd cards (1, 3) are pushed down by mt-16 so their top-left
          corner aligns with the bottom-right corner of the preceding card.
        */}
        <motion.div
          className="grid gap-5 sm:grid-cols-2"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {projects.map((project, i) => (
            <div key={project.name} className={i % 2 === 1 ? "sm:mt-16" : ""}>
              <ProjectCard project={project} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
