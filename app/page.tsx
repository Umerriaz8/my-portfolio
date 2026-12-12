"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Briefcase,
  Mail,
  Copy,
  Check,
  Sparkles,
  Terminal,
  Layers,
  ExternalLink,
  Menu,
  X,
  ChevronDown,
  Database,
  Cpu,
  Globe,
  Zap,
  Command,
  FileText,
  Printer,
  GraduationCap,
  Download,
} from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  takeaway: string;
  stack: string[];
  githubUrl: string;
  number: string;
  icon: React.ElementType;
  color: string;
  filter: string;
}

interface SkillGroup {
  number: string;
  title: string;
  skills: string[];
}

interface ResumeHighlight {
  role: string;
  org: string;
  period: string;
  points: string[];
}

const GITHUB_URL = "https://github.com/Umerriaz8";
const LINKEDIN_URL = "https://www.linkedin.com/in/umer-riaz-331472438";
const EMAIL = "umerr8455@gmail.com";
const RESUME_PDF_URL = "/Umer_Riaz_Resume.pdf";
const RESUME_DOWNLOAD_NAME = "Umer_Riaz_Resume.pdf";

const RESUME_DATA = {
  name: "Umer Riaz",
  title: "Software Engineering Student & Full-Stack / Web Developer",
  location: "Haripur / Oghi, Mansehra, Pakistan",
  summary:
    "Software Engineering student focused on building modern web applications, relational database-backed management systems, and clean object-oriented software using Next.js, TypeScript, PHP, MySQL, and Java.",
  education: [
    {
      degree: "BS Software Engineering (In Progress)",
      institution: "University / Academic Coursework",
      period: "Ongoing",
      details:
        "Core coursework in Database Management Systems (MySQL), Object-Oriented Programming (Java), Web Technologies, and Software Architecture.",
    },
  ],
  experience: [
    {
      role: "Web & Database Projects Developer",
      org: "Academic & Self-Initiated Projects",
      period: "Recent",
      points: [
        "Built Hospital, University, and Inventory Management Systems with PHP, MySQL, JavaScript, and Bootstrap.",
        "Developed responsive frontend interfaces and interactive web applications using Next.js, TypeScript, HTML5, CSS3, and Framer Motion.",
        "Implemented modular Java OOP solutions covering inheritance, interfaces, and composition.",
      ],
    },
  ] as ResumeHighlight[],
};

const PROJECTS: ProjectItem[] = [
  {
    id: "hospital-management-system",
    title: "Hospital Management System",
    category: "Full-Stack Development",
    summary:
      "An end-to-end hospital platform managing patients, doctors, appointments, medical records and billing through an organized database architecture.",
    takeaway: "Relational database design & structured CRUD",
    stack: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    githubUrl: "https://github.com/Umerriaz8/hospital-management-system",
    number: "01",
    icon: Database,
    color: "from-cyan-400/20 to-blue-500/5",
    filter: "PHP & MySQL",
  },
  {
    id: "university-management-system",
    title: "University Management System",
    category: "Database Engineering",
    summary:
      "A centralized academic management platform designed to organize student records, administrative operations and university workflows.",
    takeaway: "Academic data management & responsive UI",
    stack: ["PHP", "MySQL", "HTML", "CSS"],
    githubUrl: "https://github.com/Umerriaz8/university-management-system",
    number: "02",
    icon: Layers,
    color: "from-violet-400/20 to-purple-500/5",
    filter: "PHP & MySQL",
  },
  {
    id: "inventory-management-system",
    title: "Inventory Management System",
    category: "Full-Stack Development",
    summary:
      "A centralized inventory solution for managing stock levels, item updates and records with reliable database operations.",
    takeaway: "Stock tracking & clean database operations",
    stack: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    githubUrl: "https://github.com/Umerriaz8/Inventory-Management-System",
    number: "03",
    icon: Database,
    color: "from-emerald-400/20 to-teal-500/5",
    filter: "PHP & MySQL",
  },
  {
    id: "ai-nexus-website",
    title: "AI Nexus Website",
    category: "Frontend Engineering",
    summary:
      "A modern AI agency landing page featuring responsive layouts, smooth transitions, polished UI components and client-side validation.",
    takeaway: "Frontend experience & interactive design",
    stack: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Umerriaz8/ai-nexus-website",
    number: "04",
    icon: Globe,
    color: "from-orange-400/20 to-pink-500/5",
    filter: "Frontend",
  },
  {
    id: "java-oop-architecture-suite",
    title: "Java OOP Architecture Suite",
    category: "Software Engineering",
    summary:
      "A collection of modular Java solutions exploring interfaces, inheritance, composition and reusable object-oriented architecture.",
    takeaway: "Reusable OOP architecture & clean contracts",
    stack: ["Java", "OOP", "Interfaces"],
    githubUrl: "https://github.com/Umerriaz8/java-oop-lab-tasks",
    number: "05",
    icon: Cpu,
    color: "from-yellow-400/20 to-orange-500/5",
    filter: "Java OOP",
  },
];

const SKILLS = [
  { name: "Next.js", level: "Frontend", icon: Globe },
  { name: "TypeScript", level: "Frontend", icon: Code2 },
  { name: "JavaScript", level: "Frontend", icon: Zap },
  { name: "HTML & CSS", level: "Frontend", icon: Code2 },
  { name: "PHP", level: "Backend", icon: Terminal },
  { name: "MySQL", level: "Database", icon: Database },
  { name: "Java & OOP", level: "Programming", icon: Cpu },
  { name: "Bootstrap", level: "Frontend", icon: Layers },
  { name: "Git & GitHub", level: "Tools", icon: Code2 },
  { name: "Vercel", level: "Deployment", icon: Globe },
];

const skillGroups: SkillGroup[] = [
  {
    number: "01",
    title: "Frontend Development",
    skills: ["Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    number: "02",
    title: "Backend & Database",
    skills: ["PHP", "MySQL"],
  },
  {
    number: "03",
    title: "Programming",
    skills: ["Java", "Object-Oriented Programming"],
  },
  {
    number: "04",
    title: "Tools & Deployment",
    skills: ["Git", "GitHub", "Vercel"],
  },
];

const FILTERS = ["All", "PHP & MySQL", "Frontend", "Java OOP"];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

export function SkillsSection() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-heading">
        <span className="section-label">WHAT I WORK WITH / 04</span>
        <h2>
          My technical
          <br />
          <span>toolkit.</span>
        </h2>
        <p>
          Technologies and tools I use to build, develop, and bring ideas to life.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.number}>
            <div className="skill-card-top">
              <span>{group.number}</span>
              <span className="skill-dot" />
            </div>

            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ResumeSection({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section
      id="resume"
      className="relative z-10 mx-auto max-w-7xl px-6 py-28"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
      >
        <motion.div
          variants={fadeUp}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.3em] text-teal-300">
              02.5 / CURRICULUM VITAE
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
              My <span className="text-teal-300">Resume.</span>
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-slate-400">
              A concise overview of my education, technical projects, and core
              development skills.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={RESUME_PDF_URL}
              download={RESUME_DOWNLOAD_NAME}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-bold text-[#041019] transition hover:bg-teal-200"
            >
              <Download size={17} />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-teal-300/40 hover:text-teal-300"
            >
              <FileText size={17} />
              <span>Preview / Print CV</span>
            </button>
          </div>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* LEFT: EDUCATION & EXPERIENCE */}
          <motion.div
            variants={fadeUp}
            className="space-y-6 lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/[0.09] bg-[#0a1625] p-6">
              <div className="flex items-center gap-3 text-teal-300">
                <GraduationCap size={20} />
                <h3 className="font-mono text-xs uppercase tracking-widest">
                  Education
                </h3>
              </div>
              {RESUME_DATA.education.map((edu) => (
                <div key={edu.degree} className="mt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-lg font-bold text-white">
                      {edu.degree}
                    </h4>
                    <span className="rounded-md bg-teal-300/10 px-2.5 py-1 font-mono text-xs text-teal-300">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-300">
                    {edu.institution}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-[#0a1625] p-6">
              <div className="flex items-center gap-3 text-teal-300">
                <Briefcase size={20} />
                <h3 className="font-mono text-xs uppercase tracking-widest">
                  Experience &amp; Practical Work
                </h3>
              </div>
              {RESUME_DATA.experience.map((exp) => (
                <div key={exp.role} className="mt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-lg font-bold text-white">{exp.role}</h4>
                    <span className="rounded-md bg-white/[0.06] px-2.5 py-1 font-mono text-xs text-slate-300">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-teal-200">{exp.org}</p>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-400">
                    {exp.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-300" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: SNAPSHOT CARD */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col justify-between rounded-2xl border border-teal-300/20 bg-gradient-to-br from-[#0c1d30] to-[#081321] p-6 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs tracking-widest text-teal-300">
                RESUME SNAPSHOT
              </p>
              <h3 className="mt-2 text-2xl font-bold text-white">
                {RESUME_DATA.name}
              </h3>
              <p className="mt-1 text-sm text-slate-300">{RESUME_DATA.title}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                {RESUME_DATA.summary}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Core Stack
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    "Next.js",
                    "TypeScript",
                    "JavaScript",
                    "PHP",
                    "MySQL",
                    "Java OOP",
                    "Git",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-teal-300/20 bg-teal-300/[0.06] px-3 py-1 font-mono text-xs text-teal-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-5 text-xs">
              <a
                href={`mailto:${EMAIL}`}
                className="font-mono text-teal-300 hover:underline"
              >
                {EMAIL}
              </a>
              <span className="text-slate-600">•</span>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-slate-300 hover:text-teal-300"
              >
                GitHub
              </a>
              <span className="text-slate-600">•</span>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-slate-300 hover:text-teal-300"
              >
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default function PortfolioPage() {
  const [showIntro, setShowIntro] = useState(true);
  const [copied, setCopied] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 1600);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowIntro(false);
        setMobileMenu(false);
        setResumeModalOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const visibleProjects = useMemo(
    () =>
      PROJECTS.filter(
        (project) =>
          activeFilter === "All" || project.filter === activeFilter
      ),
    [activeFilter]
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Projects", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Resume", href: "#resume" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050b14] text-slate-100 selection:bg-teal-300/30 selection:text-teal-200">
      {/* SCROLL PROGRESS */}
      <motion.div
        className="fixed left-0 right-0 top-0 z-[100] h-[3px] origin-left bg-teal-300"
        style={{ scaleX }}
      />

      {/* ANIMATED INTRO */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.6 }}
            onClick={() => setShowIntro(false)}
            className="fixed inset-0 z-[200] flex cursor-pointer items-center justify-center bg-[#030810]"
          >
            <div className="text-center">
              <motion.div
                initial={{ scale: 0.5, rotate: -30, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "backOut" }}
                className="relative mx-auto flex h-24 w-24 items-center justify-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-0 rounded-2xl border-2 border-dashed border-teal-300/50"
                />
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-teal-300/40 bg-teal-300/10 shadow-[0_0_60px_rgba(45,212,191,0.18)]">
                  <span className="font-mono text-5xl font-bold text-teal-300">
                    U
                  </span>
                </div>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-8 font-mono text-xs uppercase tracking-[0.5em] text-slate-400"
              >
                Umer Riaz
              </motion.p>

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 150 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mx-auto mt-5 h-[2px] bg-teal-300"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(148,163,184,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.15)_1px,transparent_1px)] [background-size:60px_60px]" />

        <motion.div
          animate={{ x: [0, 40, 0], y: [0, 50, 0] }}
          transition={{ duration: 18, repeat: Infinity }}
          className="absolute -left-40 top-40 h-[450px] w-[450px] rounded-full bg-teal-500/[0.09] blur-[120px]"
        />

        <motion.div
          animate={{ x: [0, -50, 0], y: [0, -40, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -right-40 top-[700px] h-[500px] w-[500px] rounded-full bg-blue-500/[0.08] blur-[130px]"
        />
      </div>

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#050b14]/80 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-300/40 bg-teal-300/10 font-mono text-xl font-bold text-teal-300 transition group-hover:shadow-[0_0_25px_rgba(45,212,191,0.25)]">
              U
            </div>
            <div>
              <p className="font-semibold tracking-tight text-white">
                Umer Riaz
              </p>
              <p className="font-mono text-[10px] tracking-widest text-teal-300">
                DEVELOPER.PORTFOLIO
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 transition hover:text-teal-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={RESUME_PDF_URL}
              download={RESUME_DOWNLOAD_NAME}
              className="flex items-center gap-2 rounded-lg border border-teal-300/30 bg-teal-300/10 px-3.5 py-2.5 text-sm font-semibold text-teal-300 transition hover:bg-teal-300 hover:text-[#041019]"
            >
              <Download size={16} />
              <span>Resume PDF</span>
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/10 p-2.5 text-slate-300 transition hover:border-teal-300/40 hover:text-teal-300"
              aria-label="GitHub"
            >
              <Code2 size={18} />
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 rounded-lg bg-teal-300 px-4 py-2.5 text-sm font-bold text-[#041019] transition hover:bg-teal-200"
            >
              Let&apos;s Talk <ArrowUpRight size={16} />
            </a>
          </div>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="rounded-lg border border-white/10 p-2 text-white md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenu && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-white/10 bg-[#071322] md:hidden"
            >
              <div className="flex flex-col gap-5 px-6 py-6">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenu(false)}
                    className="text-sm text-slate-300 hover:text-teal-300"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="flex flex-wrap gap-3">
                  <a
                    href={RESUME_PDF_URL}
                    download={RESUME_DOWNLOAD_NAME}
                    onClick={() => setMobileMenu(false)}
                    className="inline-flex items-center gap-2 rounded-lg bg-teal-300 px-4 py-2 text-sm font-bold text-[#041019]"
                  >
                    <Download size={15} />
                    <span>Download Resume</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenu(false);
                      setResumeModalOpen(true);
                    }}
                    className="rounded-lg border border-teal-300/30 bg-teal-300/10 px-4 py-2 text-left text-sm font-semibold text-teal-300"
                  >
                    Preview CV
                  </button>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative z-10 mx-auto grid min-h-[85vh] max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-12"
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="lg:col-span-7"
        >
          <motion.div variants={fadeUp}>
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/[0.07] px-4 py-2 font-mono text-xs text-teal-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-300 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-300" />
              </span>
              SOFTWARE ENGINEERING STUDENT
            </div>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-9 font-mono text-sm tracking-widest text-slate-400"
          >
            HELLO, WORLD! I&apos;M
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-3 text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-7xl xl:text-[86px]"
          >
            Umer
            <br />
            <span className="bg-gradient-to-r from-teal-200 via-teal-400 to-cyan-500 bg-clip-text text-transparent">
              Riaz.
            </span>
          </motion.h1>

          <motion.div variants={fadeUp} className="mt-6">
            <h2 className="text-xl font-semibold text-slate-200 sm:text-2xl">
              Building ideas into{" "}
              <span className="text-teal-300">digital reality.</span>
            </h2>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-xl text-base leading-8 text-slate-400"
          >
            I develop modern web applications, database-driven systems and
            structured object-oriented software. I believe great software
            starts with clean logic, thoughtful design and attention to detail.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-4">
            <a
              href="#work"
              className="group flex items-center gap-3 rounded-xl bg-teal-300 px-6 py-3.5 text-sm font-bold text-[#041019] shadow-[0_0_30px_rgba(45,212,191,0.15)] transition hover:-translate-y-1 hover:bg-teal-200"
            >
              Explore My Work
              <ArrowUpRight
                size={18}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href={RESUME_PDF_URL}
              download={RESUME_DOWNLOAD_NAME}
              className="flex items-center gap-3 rounded-xl border border-teal-300/35 bg-teal-300/10 px-5 py-3.5 text-sm font-semibold text-teal-300 transition hover:bg-teal-300 hover:text-[#041019]"
            >
              <Download size={17} />
              Download Resume
            </a>

            <button
              onClick={copyEmail}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-teal-300/50 hover:text-teal-300"
            >
              {copied ? <Check size={17} /> : <Copy size={17} />}
              {copied ? "Email Copied!" : "Copy Email"}
            </button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-7"
          >
            <div>
              <p className="text-3xl font-bold text-white">05</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                Featured Projects
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">10+</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                Technologies
              </p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">∞</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                Ideas to Build
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* PROFILE VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative mx-auto w-full max-w-[390px] lg:col-span-5"
        >
          <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-br from-teal-400/20 via-transparent to-blue-500/20 blur-2xl" />

          <div className="relative rounded-[28px] border border-teal-300/20 bg-gradient-to-br from-[#10263b] to-[#081321] p-3 shadow-2xl">
            <div className="absolute -right-3 -top-3 z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-teal-300/30 bg-[#071322] text-teal-300">
              <Code2 size={22} />
            </div>

            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[#10263b]">
              <Image
                src="/umer1.jpg"
                alt="Umer Riaz - Software Engineering Student"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 390px"
                className="object-cover object-top transition duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06111e] via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5">
                <p className="font-mono text-xs tracking-widest text-teal-300">
                  SOFTWARE ENGINEER IN PROGRESS
                </p>
                <h3 className="mt-2 text-3xl font-bold text-white">
                  Umer Riaz
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Developer • Problem Solver • Creator
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between px-3 py-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-teal-300" />
                <span className="font-mono text-xs text-slate-300">
                  AVAILABLE FOR OPPORTUNITIES
                </span>
              </div>
              <Sparkles size={17} className="text-teal-300" />
            </div>
          </div>

          {/* FLOATING TECH LABELS */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -left-16 top-24 z-20 hidden rounded-xl border border-white/15 bg-[#0c1d30]/95 px-4 py-3 shadow-xl backdrop-blur-xl xl:block"
          >
            <div className="flex items-center gap-2">
              <Code2 className="text-teal-300" size={18} />
              <span className="font-mono text-xs text-white">Clean Code</span>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -right-16 bottom-28 z-20 hidden rounded-xl border border-white/15 bg-[#0c1d30]/95 px-4 py-3 shadow-xl backdrop-blur-xl xl:block"
          >
            <div className="flex items-center gap-2">
              <Database className="text-teal-300" size={18} />
              <span className="font-mono text-xs text-white">MySQL</span>
            </div>
          </motion.div>
        </motion.div>

        <a
          href="#work"
          className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition hover:text-teal-300 md:flex"
        >
          <span className="font-mono text-[10px] tracking-[0.3em]">
            SCROLL TO EXPLORE
          </span>
          <ChevronDown className="animate-bounce" size={18} />
        </a>
      </section>

      {/* TECH MARQUEE */}
      <section className="relative z-10 overflow-hidden border-y border-white/[0.07] bg-white/[0.02] py-6">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-12 whitespace-nowrap"
        >
          {[...Array(2)].flatMap((_, index) =>
            [
              "NEXT.JS",
              "TYPESCRIPT",
              "JAVASCRIPT",
              "PHP",
              "MYSQL",
              "JAVA",
              "TAILWIND CSS",
              "GIT",
            ].map((tech, i) => (
              <div key={`${index}-${i}`} className="flex items-center gap-12">
                <span className="font-mono text-sm font-semibold tracking-[0.2em] text-slate-500">
                  {tech}
                </span>
                <span className="text-teal-300">✳</span>
              </div>
            ))
          )}
        </motion.div>
      </section>

      {/* PROJECTS */}
      <section
        id="work"
        className="relative z-10 mx-auto max-w-7xl px-6 py-28"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <p className="font-mono text-xs tracking-[0.3em] text-teal-300">
              01 / SELECTED WORK
            </p>
            <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
                  Things I&apos;ve{" "}
                  <span className="text-teal-300">built.</span>
                </h2>
                <p className="mt-4 max-w-lg leading-7 text-slate-400">
                  A collection of projects where ideas meet logic, databases and
                  creative engineering.
                </p>
              </div>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal-300 transition hover:gap-4"
              >
                View All on GitHub <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>

          {/* FILTERS */}
          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`cursor-pointer rounded-lg border px-4 py-2.5 font-mono text-xs transition ${
                  activeFilter === filter
                    ? "border-teal-300 bg-teal-300 text-[#041019] shadow-[0_0_20px_rgba(45,212,191,0.15)]"
                    : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-teal-300/40 hover:text-teal-300"
                }`}
              >
                {filter}
              </button>
            ))}
          </motion.div>

          {/* PROJECT GRID */}
          <motion.div
            layout
            className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => {
                const Icon = project.icon;

                return (
                  <motion.article
                    layout
                    key={project.id}
                    initial={{ opacity: 0, y: 25, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    whileHover={{ y: -8 }}
                    className="group relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0a1625] p-6 transition-colors hover:border-teal-300/40"
                  >
                    <div
                      className={`pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-gradient-to-br ${project.color} blur-3xl opacity-70 transition group-hover:opacity-100`}
                    />

                    <div className="relative">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-slate-500">
                          PROJECT_{project.number}
                        </span>
                        <Icon
                          size={23}
                          className="text-teal-300 transition group-hover:scale-110"
                        />
                      </div>

                      <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-teal-300/20 bg-teal-300/[0.07] text-teal-300 transition group-hover:rotate-6 group-hover:scale-110">
                        <Icon size={29} />
                      </div>

                      <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-teal-300">
                        {project.category}
                      </p>

                      <h3 className="mt-3 text-xl font-bold leading-snug text-white transition group-hover:text-teal-300">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-400">
                        {project.summary}
                      </p>

                      <div className="mt-5 rounded-lg border border-white/[0.07] bg-white/[0.025] p-3">
                        <p className="font-mono text-[10px] text-slate-500">
                          KEY TAKEAWAY
                        </p>
                        <p className="mt-1 text-xs text-teal-200">
                          {project.takeaway}
                        </p>
                      </div>
                    </div>

                    <div className="relative mt-7 border-t border-white/[0.08] pt-5">
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 flex items-center justify-between text-sm font-semibold text-teal-300"
                      >
                        <span>Explore Source Code</span>
                        <ExternalLink
                          size={17}
                          className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                        />
                      </a>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </section>

      {/* ABOUT & SKILLS */}
      <section
        id="about"
        className="relative z-10 border-y border-white/[0.07] bg-white/[0.02] py-28"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.p
                variants={fadeUp}
                className="font-mono text-xs tracking-[0.3em] text-teal-300"
              >
                02 / BEHIND THE CODE
              </motion.p>

              <motion.h2
                variants={fadeUp}
                className="mt-5 text-4xl font-black leading-tight text-white sm:text-5xl"
              >
                More than just
                <br />
                <span className="text-teal-300">writing code.</span>
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="mt-7 max-w-xl text-base leading-8 text-slate-400"
              >
                I&apos;m a Software Engineering student passionate about building
                practical digital solutions. My focus is on developing responsive
                web applications, designing relational databases and understanding
                the fundamentals of software architecture.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="mt-4 max-w-xl text-base leading-8 text-slate-400"
              >
                I enjoy turning complex requirements into structured,
                understandable solutions. Every project is an opportunity to
                improve my problem-solving skills and become a better engineer.
              </motion.p>

              <motion.div variants={fadeUp} className="mt-8">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl border border-teal-300/30 px-5 py-3 text-sm font-semibold text-teal-300 transition hover:bg-teal-300 hover:text-[#041019]"
                >
                  <Briefcase size={18} /> Connect With Me
                  <ArrowUpRight size={16} />
                </a>
              </motion.div>
            </motion.div>

            {/* SKILLS */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs tracking-[0.3em] text-teal-300">
                    MY TOOLKIT
                  </p>
                  <h3 className="mt-3 text-2xl font-bold text-white">
                    Technologies &amp; Skills
                  </h3>
                </div>
                <Command className="text-teal-300" size={28} />
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {SKILLS.map((skill, index) => {
                  const Icon = skill.icon;

                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.06 }}
                      whileHover={{
                        y: -4,
                        borderColor: "rgba(94,234,212,0.5)",
                      }}
                      className="rounded-xl border border-white/[0.08] bg-[#0a1625] p-4 transition"
                    >
                      <Icon size={21} className="text-teal-300" />
                      <p className="mt-4 text-sm font-semibold text-white">
                        {skill.name}
                      </p>
                      <p className="mt-1 font-mono text-[10px] text-slate-500">
                        {skill.level}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          <SkillsSection />
        </div>
      </section>

      {/* RESUME SECTION */}
      <ResumeSection onOpenModal={() => setResumeModalOpen(true)} />

      {/* CONTACT */}
      <section
        id="contact"
        className="relative z-10 mx-auto max-w-5xl px-6 py-28 text-center"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="rounded-3xl border border-teal-300/20 bg-[#0a1625]/90 p-8 sm:p-14 shadow-2xl"
        >
          <motion.p
            variants={fadeUp}
            className="font-mono text-xs tracking-[0.3em] text-teal-300"
          >
            03 / GET IN TOUCH
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl"
          >
            Let&apos;s build something{" "}
            <span className="text-teal-300">reliable.</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-400"
          >
            Open to software engineering internships, collaborative projects, and
            interesting development opportunities. Feel free to reach out.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2.5 rounded-xl bg-teal-300 px-6 py-3.5 text-sm font-bold text-[#041019] transition hover:-translate-y-0.5 hover:bg-teal-200"
            >
              <Mail size={17} />
              <span>Send Email</span>
            </a>

            <a
              href={RESUME_PDF_URL}
              download={RESUME_DOWNLOAD_NAME}
              className="inline-flex items-center gap-2.5 rounded-xl border border-teal-300/35 bg-teal-300/10 px-5 py-3.5 text-sm font-semibold text-teal-300 transition hover:bg-teal-300 hover:text-[#041019]"
            >
              <Download size={17} />
              <span>Download Resume</span>
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-teal-300/40 hover:text-teal-300"
            >
              <Code2 size={17} />
              <span>GitHub</span>
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-teal-300/40 hover:text-teal-300"
            >
              <Briefcase size={17} />
              <span>LinkedIn</span>
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* PRINTABLE / PREVIEW RESUME MODAL */}
      <AnimatePresence>
        {resumeModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setResumeModalOpen(false)}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-teal-300/30 bg-[#081321] p-6 text-slate-200 shadow-2xl sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-teal-300">
                    Curriculum Vitae
                  </p>
                  <h3 className="mt-1 text-2xl font-bold text-white">
                    {RESUME_DATA.name}
                  </h3>
                  <p className="text-sm text-slate-300">{RESUME_DATA.title}</p>
                  <p className="mt-1 font-mono text-xs text-slate-400">
                    {RESUME_DATA.location} • {EMAIL}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={RESUME_PDF_URL}
                    download={RESUME_DOWNLOAD_NAME}
                    className="inline-flex items-center gap-2 rounded-lg bg-teal-300 px-3.5 py-2 text-xs font-bold text-[#041019] hover:bg-teal-200"
                  >
                    <Download size={15} />
                    <span>Download PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-teal-300/40 hover:text-teal-300"
                  >
                    <Printer size={15} />
                    <span>Print CV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setResumeModalOpen(false)}
                    className="cursor-pointer rounded-lg border border-white/15 p-2 text-slate-300 hover:border-teal-300/40 hover:text-teal-300"
                    aria-label="Close resume modal"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="mt-6 space-y-6 text-sm">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-teal-300">
                    Summary
                  </h4>
                  <p className="mt-2 leading-relaxed text-slate-300">
                    {RESUME_DATA.summary}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-teal-300">
                    Key Projects
                  </h4>
                  <div className="mt-3 space-y-3">
                    {PROJECTS.map((proj) => (
                      <div
                        key={proj.id}
                        className="rounded-xl border border-white/[0.08] bg-[#0a1625] p-3.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-semibold text-white">
                            {proj.title}
                          </span>
                          <span className="font-mono text-xs text-teal-300">
                            {proj.stack.join(" • ")}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                          {proj.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-teal-300">
                    Technical Skills
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {SKILLS.map((s) => (
                      <span
                        key={s.name}
                        className="rounded-md bg-white/[0.06] px-2.5 py-1 font-mono text-xs text-slate-200"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/[0.07] bg-[#040911] py-8 text-center font-mono text-xs text-slate-500">
        <p>
          Designed &amp; Built by{" "}
          <span className="text-slate-300">Umer Riaz</span> • Next.js,
          TypeScript &amp; Framer Motion
        </p>
      </footer>
    </main>
  );
}