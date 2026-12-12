"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Briefcase,
  Mail,
  Copy,
  Check,
  Sparkles,
  Layers,
  Terminal,
} from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  takeaway: string;
  stack: string[];
  githubUrl: string;
}

const GITHUB_URL = "https://github.com/Umerriaz8";
const LINKEDIN_URL = "https://www.linkedin.com/in/umer-riaz-331472438";
const EMAIL = "umer.riaz@example.com";

const PROJECTS: ProjectItem[] = [
  {
    id: "hospital-management-system",
    title: "Hospital Management System",
    category: "Full-Stack Web & MySQL",
    summary:
      "End-to-end web system handling patients, doctors, appointments, medical records, and billing with responsive Bootstrap UI.",
    takeaway: "Normalized MySQL tables + structured CRUD workflows",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
    githubUrl: "https://github.com/Umerriaz8/hospital-management-system",
  },
  {
    id: "university-management-system",
    title: "University Management System",
    category: "Full-Stack Web & Database",
    summary:
      "Academic and administrative web platform built on PHP and MySQL to organize records and daily workflows across devices.",
    takeaway: "Organized academic data + responsive views",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
    githubUrl: "https://github.com/Umerriaz8/university-management-system",
  },
  {
    id: "inventory-management-system",
    title: "Inventory Management System",
    category: "Full-Stack Web & MySQL",
    summary:
      "Centralized web application for tracking stock levels, item updates, and inventory records reliably.",
    takeaway: "Accurate stock tracking + clean database operations",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
    githubUrl: "https://github.com/Umerriaz8/Inventory-Management-System",
  },
  {
    id: "ai-nexus-website",
    title: "AI Nexus Website",
    category: "Frontend & UI Engineering",
    summary:
      "Responsive AI agency landing experience with smooth scroll transitions, clear hierarchy, and form validation.",
    takeaway: "Smooth motion + client-side validation",
    stack: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Umerriaz8/ai-nexus-website",
  },
  {
    id: "java-oop-architecture-suite",
    title: "Java OOP Architecture Suite",
    category: "OOP & Core Java",
    summary:
      "Modular Java solutions modeling multi-role entities, interfaces, composition, and inheritance cleanly.",
    takeaway: "Clean contracts + reusable OOP structure",
    stack: ["Java", "OOP", "Interfaces", "Inheritance"],
    githubUrl: "https://github.com/Umerriaz8/java-oop-lab-tasks",
  },
];

const CORE_SKILLS = [
  "Next.js & TypeScript",
  "JavaScript, HTML & CSS",
  "PHP & MySQL",
  "Bootstrap",
  "Java & OOP",
  "Git & Vercel",
];

export default function PortfolioPage() {
  const [showIntro, setShowIntro] = useState(true);
  const [copied, setCopied] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowIntro(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filters = ["All", "PHP & MySQL", "Frontend", "Java OOP"];

  const visibleProjects = PROJECTS.filter((project) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "PHP & MySQL") return project.stack.includes("MySQL");
    if (activeFilter === "Frontend") return project.stack.includes("JavaScript") && !project.stack.includes("MySQL");
    if (activeFilter === "Java OOP") return project.stack.includes("Java");
    return true;
  });

  return (
    <div className="min-h-screen bg-[#071322] text-slate-100 selection:bg-teal-300/20 selection:text-teal-200">
      {/* HEXAGON + "U" INTRO */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            onClick={() => setShowIntro(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#050e19] cursor-pointer"
          >
            <div className="relative flex h-24 w-24 items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className="h-24 w-24 overflow-visible"
                fill="none"
              >
                <motion.polygon
                  points="50,5 91,27.5 91,72.5 50,95 9,72.5 9,27.5"
                  stroke="#5eead4"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
              <motion.span
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.35, ease: "easeOut" }}
                className="absolute font-mono text-3xl font-bold text-teal-300"
              >
                U
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING TOP BAR */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#071322]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-3 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-teal-400/40 bg-teal-400/10 font-mono text-sm font-bold text-teal-300 transition group-hover:bg-teal-400/20">
              U
            </span>
            <span className="text-sm font-semibold tracking-tight text-white">
              Umer Riaz
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-300">
            <a href="#work" className="hover:text-teal-300 transition">
              Projects
            </a>
            <a href="#about" className="hover:text-teal-300 transition">
              About
            </a>
            <a href="#contact" className="hover:text-teal-300 transition">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 font-mono text-xs text-slate-200 hover:border-teal-300/50 hover:text-teal-300 transition"
            >
              GitHub
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pt-12 pb-24">
        {/* HERO SPLIT BLOCK */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center py-6">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-400/10 px-3.5 py-1 font-mono text-xs text-teal-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Software Engineering Portfolio</span>
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-6xl leading-[1.08]">
              Umer Riaz —{" "}
              <span className="text-teal-300">practical web &amp; OOP</span>{" "}
              systems.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              I build clean web applications, relational database-backed systems,
              and structured object-oriented software with a focus on clarity,
              reliability, and real usability.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-teal-200 transition"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 hover:border-teal-300/40 hover:text-teal-300 transition cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-teal-300" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-teal-300" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* PORTRAIT CARD */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative w-64 sm:w-72 rounded-2xl border border-white/15 bg-[#0c1d33] p-2.5 shadow-2xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                <Image
                  src="/umer1.jpg"
                  alt="Umer Riaz"
                  fill
                  sizes="(max-width: 768px) 260px, 290px"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 pb-1">
                <div>
                  <p className="text-sm font-semibold text-white">Umer Riaz</p>
                  <p className="font-mono text-xs text-teal-300">
                    Web • MySQL • Java
                  </p>
                </div>
                <span className="rounded-md bg-white/5 px-2 py-1 font-mono text-[11px] text-slate-300">
                  5 Projects
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION WITH CATEGORY FILTER */}
        <section id="work" className="mt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-teal-300">
                Selected Work
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
                Built &amp; Shipped Systems
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-lg px-3 py-1.5 font-mono text-xs transition cursor-pointer ${
                      active
                        ? "bg-teal-300 text-slate-950 font-semibold"
                        : "border border-white/10 bg-white/5 text-slate-300 hover:border-teal-300/40 hover:text-teal-300"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, idx) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0c1d33]/90 p-6 transition hover:-translate-y-1 hover:border-teal-300/45"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-slate-400">
                    <span>0{idx + 1}</span>
                    <span className="text-teal-300">{project.category}</span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-white group-hover:text-teal-300 transition">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.summary}
                  </p>

                  <p className="mt-4 rounded-lg border border-white/10 bg-[#071322]/70 px-3 py-2 font-mono text-xs text-teal-200">
                    {project.takeaway}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-teal-300 hover:underline shrink-0"
                  >
                    <span>Code</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ABOUT & STACK SECTION */}
        <section
          id="about"
          className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-12"
        >
          <div className="md:col-span-7 rounded-2xl border border-white/10 bg-[#0c1d33]/80 p-6 sm:p-8">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-teal-300">
              <Terminal className="h-4 w-4" />
              <span>How I Build</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-white">
              Structured logic, clean interfaces, steady iteration.
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
              Whether I&apos;m designing a relational database schema for
              hospital or inventory records, writing modular Java classes, or
              polishing a front-end interface, I focus on keeping code clear,
              maintainable, and easy to extend.
            </p>
          </div>

          <div className="md:col-span-5 rounded-2xl border border-white/10 bg-[#0c1d33]/80 p-6 sm:p-8">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-teal-300">
              <Layers className="h-4 w-4" />
              <span>Tools &amp; Stack</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {CORE_SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/10 bg-[#071322] px-3 py-1.5 font-mono text-xs text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT FOOTER BLOCK */}
        <section
          id="contact"
          className="mt-16 rounded-2xl border border-teal-400/25 bg-[#0c1d33] p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-teal-300">
              Get In Touch
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
              Open to opportunities &amp; collaborations.
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Reach out on email, GitHub, or LinkedIn to discuss projects or
              roles.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-300 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-teal-200 transition"
            >
              <Mail className="h-4 w-4" />
              <span>Email Me</span>
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-teal-300/40 hover:text-teal-300 transition"
            >
              <Code2 className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-teal-300/40 hover:text-teal-300 transition"
            >
              <Briefcase className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-6 text-center font-mono text-xs text-slate-400">
        Umer Riaz • Built with Next.js &amp; Tailwind CSS
      </footer>
    </div>
  );
}