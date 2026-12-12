"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Command,
  Copy,
  Check,
  Code2,
  Briefcase,
  Mail,
  Terminal,
  Sparkles,
  Layers,
  X,
  Search,
} from "lucide-react";

interface Project {
  id: string;
  title: string;
  tagline: string;
  role: string;
  stack: string[];
  problem: string;
  solution: string;
  highlight: string;
  githubUrl: string;
  liveUrl?: string;
}

const GITHUB_URL = "https://github.com/Umerriaz8";
const LINKEDIN_URL = "https://www.linkedin.com/in/umer-riaz-331472438";

const PROJECTS: Project[] = [
  {
    id: "hospital-management-system",
    title: "Hospital Management System",
    tagline:
      "Full-stack web system for patients, doctors, appointments, billing, and medical records.",
    role: "Full-Stack Web & MySQL",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
    problem:
      "Managing patient records, doctor schedules, appointments, and billing manually or in disconnected files leads to errors and slow lookups.",
    solution:
      "Built a structured PHP and MySQL web application with responsive Bootstrap views, authentication, and dedicated modules for patients, doctors, appointments, records, and billing.",
    highlight: "End-to-end CRUD workflows + relational MySQL schema",
    githubUrl: "https://github.com/Umerriaz8/hospital-management-system",
  },
  {
    id: "university-management-system",
    title: "University Management System",
    tagline:
      "Academic and administrative web platform backed by PHP and MySQL with responsive UI.",
    role: "Full-Stack Web & Database",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
    problem:
      "Academic data and institutional records need organized storage and accessible web workflows across devices.",
    solution:
      "Developed a responsive web system using PHP and MySQL with Bootstrap components to structure records and streamline core management tasks.",
    highlight: "Structured database backing + responsive Bootstrap UI",
    githubUrl: "https://github.com/Umerriaz8/university-management-system",
  },
  {
    id: "inventory-management-system",
    title: "Inventory Management System",
    tagline:
      "Web-based stock and item tracking application built with PHP, MySQL, and Bootstrap.",
    role: "Full-Stack Web & MySQL",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
    problem:
      "Tracking stock levels and item updates without a centralized database makes inventory counts unreliable.",
    solution:
      "Implemented a PHP and MySQL inventory application with interactive front-end controls and Bootstrap styling to keep item records organized and up to date.",
    highlight: "Centralized stock tracking + clean database operations",
    githubUrl: "https://github.com/Umerriaz8/Inventory-Management-System",
  },
  {
    id: "ai-nexus-website",
    title: "AI Nexus Website",
    tagline:
      "Responsive AI agency landing page with smooth scroll motion and form validation.",
    role: "Frontend & UI Engineering",
    stack: ["HTML", "CSS", "JavaScript"],
    problem:
      "Agency landing pages often lose visitor engagement due to stiff layouts, jarring transitions, or weak form feedback.",
    solution:
      "Crafted a responsive landing page featuring smooth scroll animations, clean visual hierarchy, and client-side form validation.",
    highlight: "Responsive layout + smooth scroll & form validation",
    githubUrl: "https://github.com/Umerriaz8/ai-nexus-website",
  },
  {
    id: "java-oop-architecture-suite",
    title: "Java OOP Architecture Suite",
    tagline:
      "Object-oriented Java implementations for multi-role entities, interfaces, and inheritance.",
    role: "OOP & Core Java",
    stack: ["Java", "OOP", "Interfaces", "Inheritance"],
    problem:
      "Modeling overlapping roles, shared contracts, and type hierarchies cleanly without duplicating logic or hitting ambiguity issues.",
    solution:
      "Designed modular Java classes and interfaces—including multi-role entities, staff/student models, and inheritance/composition exercises.",
    highlight: "Clean interface contracts + modular Java design",
    githubUrl: "https://github.com/Umerriaz8/java-oop-lab-tasks",
  },
];

const TECH_STACK = [
  "HTML & CSS",
  "JavaScript",
  "TypeScript",
  "PHP",
  "MySQL",
  "Bootstrap",
  "Java",
  "Next.js & Git",
];

export default function PortfolioPage() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [copied, setCopied] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showIntro, setShowIntro] = useState(true);

  const email = "umer.riaz@example.com";

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setSelectedProject(null);
        setShowIntro(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const quickActions = [
    {
      label: "Replay Intro Animation",
      hint: "Effect",
      onClick: () => {
        setCmdOpen(false);
        setShowIntro(true);
      },
    },
    {
      label: "Jump to Projects",
      hint: "Section",
      onClick: () => {
        setCmdOpen(false);
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: "Jump to Contact",
      hint: "Section",
      onClick: () => {
        setCmdOpen(false);
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: "Copy Email Address",
      hint: email,
      onClick: () => {
        copyEmail();
        setCmdOpen(false);
      },
    },
    {
      label: "Open GitHub Profile",
      hint: "Umerriaz8",
      onClick: () => {
        setCmdOpen(false);
        window.open(GITHUB_URL, "_blank", "noopener,noreferrer");
      },
    },
    {
      label: "Open LinkedIn Profile",
      hint: "Umer Riaz",
      onClick: () => {
        setCmdOpen(false);
        window.open(LINKEDIN_URL, "_blank", "noopener,noreferrer");
      },
    },
  ].filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="relative min-h-screen bg-tech-grid text-zinc-100">
      {/* OPENING INTRO NAME EFFECT */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setShowIntro(false)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950 px-6 cursor-pointer"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <span className="inline-block rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-violet-300 mb-4">
                Portfolio
              </span>
              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight bg-gradient-to-r from-white via-violet-200 to-cyan-200 bg-clip-text text-transparent">
                Umer Riaz
              </h1>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto mt-4 h-[2px] w-28 origin-left rounded-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ambient Cursor Spotlight */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(139, 92, 246, 0.12), transparent 80%)`,
        }}
      />

      {/* Top Sticky Floating Header */}
      <header className="sticky top-4 z-30 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-zinc-950/75 px-4 py-3 backdrop-blur-xl shadow-2xl">
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/15 border border-violet-400/30 font-mono text-xs font-semibold text-violet-300 group-hover:bg-violet-500/25 transition">
              UR
            </span>
            <span className="text-sm font-semibold tracking-tight text-zinc-100">
              Umer Riaz
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-400">
            <a href="#about" className="hover:text-white transition">
              About
            </a>
            <a href="#projects" className="hover:text-white transition">
              Projects
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </nav>

          <button
            onClick={() => setCmdOpen(true)}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-300 hover:border-violet-400/40 hover:bg-white/[0.08] transition cursor-pointer"
          >
            <Command className="h-3.5 w-3.5 text-violet-400" />
            <span>Quick Menu</span>
            <kbd className="rounded bg-black/60 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 border border-white/10">
              Ctrl K
            </kbd>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-24">
        {/* BENTO GRID SECTION */}
        <section id="about" className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Hero Main Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="md:col-span-9 bento-card flex flex-col justify-between rounded-3xl p-6 sm:p-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 mb-5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Open to Engineering Roles &amp; Selective Builds
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1]">
                Umer Riaz —{" "}
                <span className="bg-gradient-to-r from-violet-300 via-fuchsia-200 to-cyan-200 bg-clip-text text-transparent">
                  Software Engineer
                </span>{" "}
                building sharp, reliable software.
              </h1>

              <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-zinc-400">
                Software engineering student focused on clean UI architecture,
                relational databases, and practical web and OOP systems. I care
                about clarity, reliability, and code that holds up in practice.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 transition"
              >
                Explore Projects
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/[0.08] transition cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-zinc-400" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Compact Profile Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="md:col-span-3 bento-card relative overflow-hidden rounded-3xl min-h-[220px] md:min-h-[250px] max-h-[290px] group"
          >
            <Image
              src="/umer1.jpg"
              alt="Umer Riaz"
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover object-top transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
            <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-violet-300">
                  Software Engineering
                </p>
                <p className="text-sm font-semibold text-white">Umer Riaz</p>
              </div>
              <span className="rounded-md border border-white/15 bg-black/60 px-2 py-0.5 font-mono text-[10px] text-zinc-300 backdrop-blur">
                PK
              </span>
            </div>
          </motion.div>

          {/* Tech Stack Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="md:col-span-7 bento-card rounded-3xl p-6"
          >
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 mb-4">
              <Layers className="h-4 w-4 text-violet-400" />
              <span>Core Stack &amp; Tools</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-200 hover:border-violet-400/40 hover:bg-violet-500/10 transition"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Engineering Mindset Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="md:col-span-5 bento-card rounded-3xl p-6 flex flex-col justify-between"
          >
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
              <Terminal className="h-4 w-4 text-cyan-400" />
              <span>How I Approach Work</span>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Break problems into clear components, build working iterations
              early, debug systematically, and polish the details users actually
              feel.
            </p>
          </motion.div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-violet-400">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Selected Work</span>
              </div>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Projects &amp; Case Studies
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400">
              Click any card to inspect problem, solution &amp; architecture notes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                onClick={() => setSelectedProject(project)}
                className="bento-card group cursor-pointer flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs text-zinc-500">
                      0{idx + 1} / {project.role}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-violet-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                  </div>

                  <h3 className="text-lg font-semibold text-white group-hover:text-violet-200 transition">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                    {project.tagline}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="contact"
          className="mt-16 bento-card rounded-3xl p-6 sm:p-10"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-violet-400">
              Contact
            </p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Let&apos;s build something solid together.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400">
              Have a project idea, internship opportunity, or technical
              collaboration in mind? Reach out directly.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-400 transition"
              >
                <Mail className="h-4 w-4" />
                <span>Send Email</span>
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/[0.08] transition"
              >
                <Code2 className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/[0.08] transition"
              >
                <Briefcase className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* PROJECT CASE STUDY MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl border border-white/15 bg-zinc-950 p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-violet-400">
                    {selectedProject.role}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl border border-white/10 p-2 text-zinc-400 hover:text-white hover:bg-white/5 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-4 text-sm">
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                  <p className="font-mono text-xs uppercase text-zinc-400 mb-1">
                    Problem
                  </p>
                  <p className="text-zinc-200 leading-relaxed">
                    {selectedProject.problem}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                  <p className="font-mono text-xs uppercase text-zinc-400 mb-1">
                    Approach &amp; Implementation
                  </p>
                  <p className="text-zinc-200 leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="font-mono text-xs text-emerald-400">
                    ★ {selectedProject.highlight}
                  </span>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-zinc-950 hover:bg-zinc-200 transition"
                  >
                    <span>View Code</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* COMMAND PALETTE (CTRL + K) */}
      <AnimatePresence>
        {cmdOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCmdOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 pt-24 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                <Search className="h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a command or jump to section..."
                  className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
                />
                <button
                  onClick={() => setCmdOpen(false)}
                  className="font-mono text-[11px] text-zinc-500 hover:text-zinc-300 cursor-pointer"
                >
                  ESC
                </button>
              </div>

              <div className="p-2 max-h-72 overflow-y-auto">
                {quickActions.length > 0 ? (
                  quickActions.map((action) => (
                    <button
                      key={action.label}
                      onClick={action.onClick}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-zinc-200 hover:bg-violet-500/15 hover:text-white transition cursor-pointer"
                    >
                      <span>{action.label}</span>
                      <span className="font-mono text-xs text-zinc-500">
                        {action.hint}
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="px-3 py-6 text-center text-xs text-zinc-500">
                    No matching action found.
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}