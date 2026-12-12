"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Briefcase,
  Mail,
  ExternalLink,
  FolderGit2,
  Copy,
  Check,
} from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  role: string;
  description: string;
  architectureNote: string;
  stack: string[];
  githubUrl: string;
  featured: boolean;
}

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  points: string[];
}

const GITHUB_URL = "https://github.com/Umerriaz8";
const LINKEDIN_URL = "https://www.linkedin.com/in/umer-riaz-331472438";
const EMAIL = "umer.riaz@example.com";

const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Full-Stack Web",
    role: "Web & MySQL Systems Builder",
    period: "Academic & Personal Builds",
    points: [
      "Built relational database-backed web applications in PHP and MySQL with responsive Bootstrap interfaces.",
      "Structured CRUD workflows for Hospital, University, and Inventory management with clear state and validation.",
      "Focused on clean UI hierarchy, maintainable code structure, and practical end-to-end usability.",
    ],
  },
  {
    company: "Core & OOP",
    role: "Java OOP & Architecture",
    period: "Object-Oriented Design",
    points: [
      "Designed modular Java classes, interfaces, and inheritance hierarchies for multi-role entities.",
      "Solved role-overlap and contract clarity problems cleanly without duplicating logic.",
      "Applied object-oriented principles across structured lab and architectural exercises.",
    ],
  },
  {
    company: "Frontend & UI",
    role: "Next.js, TypeScript & UI",
    period: "Modern Web & Motion",
    points: [
      "Developed responsive interfaces and landing experiences using HTML, CSS, JavaScript, TypeScript, and Next.js.",
      "Implemented smooth transitions, interactive modals, and client-side form validation.",
      "Handled local builds, Git workflows, and production deployments on Vercel.",
    ],
  },
];

const PROJECTS: ProjectItem[] = [
  {
    id: "hospital-management-system",
    title: "Hospital Management System",
    role: "Featured System • Full-Stack Web & MySQL",
    description:
      "A structured web platform for managing patients, doctors, appointments, billing, and medical records with organized database operations and responsive Bootstrap layouts.",
    architectureNote:
      "Separates patient, doctor, scheduling, and billing records inside a normalized MySQL schema with clean form flows.",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
    githubUrl: "https://github.com/Umerriaz8/hospital-management-system",
    featured: true,
  },
  {
    id: "university-management-system",
    title: "University Management System",
    role: "Featured System • Full-Stack Web & Database",
    description:
      "Academic and administrative web system backed by PHP and MySQL, designed to keep institutional data organized and accessible across screen sizes.",
    architectureNote:
      "Combines relational database tables with responsive Bootstrap views for fast lookup and record updates.",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
    githubUrl: "https://github.com/Umerriaz8/university-management-system",
    featured: true,
  },
  {
    id: "inventory-management-system",
    title: "Inventory Management System",
    role: "Featured System • Full-Stack Web & MySQL",
    description:
      "Web-based stock and item tracking application built with PHP, MySQL, and Bootstrap to replace manual tracking with reliable centralized records.",
    architectureNote:
      "Keeps stock quantities and item records synchronized through structured CRUD operations and clear UI controls.",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
    githubUrl: "https://github.com/Umerriaz8/Inventory-Management-System",
    featured: true,
  },
  {
    id: "ai-nexus-website",
    title: "AI Nexus Website",
    role: "Frontend & UI Engineering",
    description:
      "Responsive AI agency landing page with smooth scroll motion, clear section rhythm, and client-side form validation.",
    architectureNote:
      "Prioritizes crisp typography, responsive spacing, and interactive user feedback.",
    stack: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Umerriaz8/ai-nexus-website",
    featured: false,
  },
  {
    id: "java-oop-architecture-suite",
    title: "Java OOP Architecture Suite",
    role: "OOP & Core Java",
    description:
      "Object-oriented Java implementations covering multi-role entities, interfaces, composition, and inheritance without ambiguity.",
    architectureNote:
      "Focuses on clean contracts, reusable components, and clear type modeling.",
    stack: ["Java", "OOP", "Interfaces", "Inheritance"],
    githubUrl: "https://github.com/Umerriaz8/java-oop-lab-tasks",
    featured: false,
  },
];

const RECENT_TECH = [
  "JavaScript & TypeScript",
  "Next.js & React",
  "PHP & MySQL",
  "HTML, CSS & Bootstrap",
  "Core Java & OOP",
  "Git & Vercel",
];

export default function PortfolioPage() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeTab, setActiveTab] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 1550);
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

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const otherProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <div className="min-h-screen bg-[#0a192f] text-[#ccd6f6] selection:bg-[#64ffda]/20 selection:text-[#64ffda]">
      {/* HEXAGON + "U" OPENING INTRO */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            onClick={() => setShowIntro(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#061121] cursor-pointer"
          >
            <div className="relative flex h-24 w-24 items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className="h-24 w-24 overflow-visible"
                fill="none"
              >
                <motion.polygon
                  points="50,5 91,27.5 91,72.5 50,95 9,72.5 9,27.5"
                  stroke="#64ffda"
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
                className="absolute font-mono text-3xl font-bold text-[#64ffda]"
              >
                U
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOP NAVBAR */}
      <header className="sticky top-0 z-30 border-b border-[#112240]/80 bg-[#0a192f]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
          <a
            href="#"
            aria-label="Umer Riaz Home"
            className="group flex items-center gap-3"
          >
            <span className="relative flex h-10 w-10 items-center justify-center">
              <svg viewBox="0 0 100 100" className="h-10 w-10" fill="none">
                <polygon
                  points="50,5 91,27.5 91,72.5 50,95 9,72.5 9,27.5"
                  stroke="#64ffda"
                  strokeWidth="5"
                  strokeLinejoin="round"
                  className="transition duration-300 group-hover:fill-[#64ffda]/10"
                />
              </svg>
              <span className="absolute font-mono text-sm font-bold text-[#64ffda]">
                U
              </span>
            </span>
          </a>

          <nav className="flex items-center gap-5 sm:gap-8 font-mono text-xs sm:text-[13px]">
            <a
              href="#about"
              className="text-[#ccd6f6] transition hover:text-[#64ffda]"
            >
              <span className="text-[#64ffda]">01.</span> About
            </a>
            <a
              href="#experience"
              className="hidden sm:inline text-[#ccd6f6] transition hover:text-[#64ffda]"
            >
              <span className="text-[#64ffda]">02.</span> Focus
            </a>
            <a
              href="#projects"
              className="text-[#ccd6f6] transition hover:text-[#64ffda]"
            >
              <span className="text-[#64ffda]">03.</span> Work
            </a>
            <a
              href="#contact"
              className="text-[#ccd6f6] transition hover:text-[#64ffda]"
            >
              <span className="text-[#64ffda]">04.</span> Contact
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-[#64ffda] px-3.5 py-2 text-[#64ffda] transition hover:bg-[#64ffda]/10"
            >
              GitHub
            </a>
          </nav>
        </div>
      </header>

      {/* LEFT SOCIAL SIDEBAR (DESKTOP) */}
      <aside className="fixed bottom-0 left-7 z-20 hidden lg:flex flex-col items-center gap-5 text-[#8892b0]">
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="transition hover:-translate-y-1 hover:text-[#64ffda]"
        >
          <Code2 className="h-5 w-5" />
        </a>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="transition hover:-translate-y-1 hover:text-[#64ffda]"
        >
          <Briefcase className="h-5 w-5" />
        </a>
        <a
          href={`mailto:${EMAIL}`}
          aria-label="Email"
          className="transition hover:-translate-y-1 hover:text-[#64ffda]"
        >
          <Mail className="h-5 w-5" />
        </a>
        <div className="h-24 w-[1px] bg-[#8892b0]/40" />
      </aside>

      {/* RIGHT EMAIL SIDEBAR (DESKTOP) */}
      <aside className="fixed bottom-0 right-7 z-20 hidden lg:flex flex-col items-center gap-6 text-[#8892b0]">
        <a
          href={`mailto:${EMAIL}`}
          style={{ writingMode: "vertical-rl" }}
          className="font-mono text-xs tracking-widest transition hover:-translate-y-1 hover:text-[#64ffda]"
        >
          {EMAIL}
        </a>
        <div className="h-24 w-[1px] bg-[#8892b0]/40" />
      </aside>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-5xl px-6 sm:px-10 lg:px-16">
        {/* HERO SECTION */}
        <section className="flex min-h-[78vh] flex-col justify-center py-16">
          <p className="font-mono text-sm sm:text-base text-[#64ffda]">
            Hi, my name is
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#ccd6f6] sm:text-6xl lg:text-7xl">
            Umer Riaz.
          </h1>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#8892b0] sm:text-5xl lg:text-6xl">
            I build things for the web.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#8892b0] sm:text-lg">
            I&apos;m a software engineering student focused on building practical
            web applications, structured{" "}
            <span className="text-[#64ffda]">relational databases</span>, and
            clean <span className="text-[#64ffda]">object-oriented</span>{" "}
            software that holds up in real-world use.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded border border-[#64ffda] px-6 py-3.5 font-mono text-sm text-[#64ffda] transition hover:bg-[#64ffda]/10"
            >
              View My Work
            </a>
            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded border border-[#233554] bg-[#112240] px-5 py-3.5 font-mono text-sm text-[#ccd6f6] transition hover:border-[#64ffda]/60 hover:text-[#64ffda] cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-[#64ffda]" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#64ffda]" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* 01. ABOUT ME */}
        <section id="about" className="py-20">
          <div className="flex items-center gap-3">
            <h2 className="flex items-baseline gap-2 text-2xl font-bold text-[#ccd6f6] sm:text-3xl">
              <span className="font-mono text-lg text-[#64ffda] sm:text-xl">
                01.
              </span>
              About Me
            </h2>
            <div className="h-[1px] flex-1 max-w-xs bg-[#233554]" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-12 items-start">
            <div className="md:col-span-7 space-y-4 text-[#8892b0] leading-relaxed">
              <p>
                Hello! I&apos;m Umer Riaz, a software engineering student who
                enjoys turning requirements into clear, functional applications—from
                database-backed management systems to responsive front-end
                interfaces.
              </p>
              <p>
                My work centers on structured{" "}
                <span className="text-[#64ffda]">PHP &amp; MySQL</span> web
                systems, modern{" "}
                <span className="text-[#64ffda]">Next.js / TypeScript</span>{" "}
                front-ends, and well-organized{" "}
                <span className="text-[#64ffda]">Java OOP</span> design. I care
                about clean architecture, readable code, and steady iteration.
              </p>
              <p>Here are a few technologies I&apos;ve been working with:</p>

              <ul className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-xs sm:text-sm text-[#a8b2d1]">
                {RECENT_TECH.map((tech) => (
                  <li key={tech} className="flex items-center gap-2">
                    <span className="text-[#64ffda]">▹</span>
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* PORTRAIT WITH TEAL FRAME */}
            <div className="md:col-span-5 flex justify-center">
              <div className="group relative w-64 sm:w-72">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded bg-[#112240]">
                  <Image
                    src="/umer1.jpg"
                    alt="Umer Riaz"
                    fill
                    sizes="(max-width: 768px) 260px, 290px"
                    className="object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#64ffda]/10 mix-blend-screen transition duration-300 group-hover:bg-transparent" />
                </div>
                <div className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded border-2 border-[#64ffda] -z-10 transition duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />
              </div>
            </div>
          </div>
        </section>

        {/* 02. FOCUS / ENGINEERING AREAS */}
        <section id="experience" className="py-20 max-w-3xl">
          <div className="flex items-center gap-3">
            <h2 className="flex items-baseline gap-2 text-2xl font-bold text-[#ccd6f6] sm:text-3xl">
              <span className="font-mono text-lg text-[#64ffda] sm:text-xl">
                02.
              </span>
              Engineering Focus
            </h2>
            <div className="h-[1px] flex-1 max-w-xs bg-[#233554]" />
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-6">
            <div className="flex sm:flex-col overflow-x-auto sm:overflow-visible border-b sm:border-b-0 sm:border-l border-[#233554]">
              {EXPERIENCES.map((exp, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={exp.company}
                    onClick={() => setActiveTab(idx)}
                    className={`whitespace-nowrap px-4 py-3 text-left font-mono text-xs sm:text-sm transition cursor-pointer ${
                      isActive
                        ? "border-b-2 sm:border-b-0 sm:border-l-2 border-[#64ffda] bg-[#112240] text-[#64ffda]"
                        : "text-[#8892b0] hover:bg-[#112240]/50 hover:text-[#ccd6f6]"
                    }`}
                  >
                    {exp.company}
                  </button>
                );
              })}
            </div>

            <div className="min-h-[210px] flex-1 py-1">
              <h3 className="text-lg sm:text-xl font-semibold text-[#ccd6f6]">
                {EXPERIENCES[activeTab].role}{" "}
                <span className="text-[#64ffda]">
                  @ {EXPERIENCES[activeTab].company}
                </span>
              </h3>
              <p className="mt-1 font-mono text-xs text-[#8892b0]">
                {EXPERIENCES[activeTab].period}
              </p>

              <ul className="mt-4 space-y-3 text-sm sm:text-base text-[#8892b0]">
                {EXPERIENCES[activeTab].points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-1 font-mono text-xs text-[#64ffda]">
                      ▹
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 03. SOME THINGS I'VE BUILT */}
        <section id="projects" className="py-20">
          <div className="flex items-center gap-3">
            <h2 className="flex items-baseline gap-2 text-2xl font-bold text-[#ccd6f6] sm:text-3xl">
              <span className="font-mono text-lg text-[#64ffda] sm:text-xl">
                03.
              </span>
              Some Things I&apos;ve Built
            </h2>
            <div className="h-[1px] flex-1 max-w-xs bg-[#233554]" />
          </div>

          <div className="mt-10 space-y-12">
            {featuredProjects.map((project, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={project.id}
                  className="grid grid-cols-1 gap-6 rounded-lg bg-[#112240]/85 p-6 sm:p-8 md:grid-cols-12 items-center border border-[#233554]/70"
                >
                  <div
                    className={`md:col-span-5 rounded-md border border-[#233554] bg-[#0a192f] p-5 ${
                      reversed ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    <p className="font-mono text-xs uppercase tracking-wider text-[#64ffda]">
                      Architecture Note
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#a8b2d1]">
                      {project.architectureNote}
                    </p>
                  </div>

                  <div
                    className={`md:col-span-7 ${
                      reversed ? "md:order-1 md:text-left" : "md:order-2 md:text-right"
                    }`}
                  >
                    <p className="font-mono text-xs text-[#64ffda]">
                      {project.role}
                    </p>
                    <h3 className="mt-1 text-xl sm:text-2xl font-bold text-[#ccd6f6]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#8892b0]">
                      {project.description}
                    </p>

                    <ul
                      className={`mt-4 flex flex-wrap gap-3 font-mono text-xs text-[#a8b2d1] ${
                        reversed ? "justify-start" : "md:justify-end"
                      }`}
                    >
                      {project.stack.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>

                    <div
                      className={`mt-5 flex items-center gap-4 ${
                        reversed ? "justify-start" : "md:justify-end"
                      }`}
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} on GitHub`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#ccd6f6] transition hover:text-[#64ffda]"
                      >
                        <Code2 className="h-4 w-4" />
                        <span>Repository</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-20">
            <h3 className="text-center text-xl sm:text-2xl font-semibold text-[#ccd6f6]">
              Other Noteworthy Projects
            </h3>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {otherProjects.map((project) => (
                <a
                  key={project.id}
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded bg-[#112240] p-6 border border-[#233554]/60 transition hover:-translate-y-1.5 hover:border-[#64ffda]/50"
                >
                  <div>
                    <div className="flex items-center justify-between text-[#64ffda]">
                      <FolderGit2 className="h-8 w-8" />
                      <ExternalLink className="h-4 w-4 text-[#8892b0] transition group-hover:text-[#64ffda]" />
                    </div>
                    <h4 className="mt-5 text-lg font-semibold text-[#ccd6f6] transition group-hover:text-[#64ffda]">
                      {project.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#8892b0]">
                      {project.description}
                    </p>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2.5 font-mono text-xs text-[#8892b0]">
                    {project.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 04. WHAT'S NEXT? GET IN TOUCH */}
        <section id="contact" className="py-24 text-center max-w-xl mx-auto">
          <p className="font-mono text-sm text-[#64ffda]">
            04. What&apos;s Next?
          </p>
          <h2 className="mt-2 text-3xl sm:text-5xl font-bold text-[#ccd6f6]">
            Get In Touch
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#8892b0]">
            Have a project idea, software role, or technical collaboration in
            mind? My inbox is open—feel free to reach out on email, GitHub, or
            LinkedIn.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${EMAIL}`}
              className="rounded border border-[#64ffda] px-7 py-3.5 font-mono text-sm text-[#64ffda] transition hover:bg-[#64ffda]/10"
            >
              Say Hello
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-[#233554] bg-[#112240] px-6 py-3.5 font-mono text-sm text-[#ccd6f6] transition hover:border-[#64ffda]/60 hover:text-[#64ffda]"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="pb-8 pt-4 text-center font-mono text-xs text-[#8892b0]">
        <div className="mb-3 flex justify-center gap-5 lg:hidden">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#64ffda]"
          >
            GitHub
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#64ffda]"
          >
            LinkedIn
          </a>
          <a href={`mailto:${EMAIL}`} className="hover:text-[#64ffda]">
            Email
          </a>
        </div>
        <p>Built by Umer Riaz • Next.js &amp; Tailwind CSS</p>
      </footer>
    </div>
  );
}