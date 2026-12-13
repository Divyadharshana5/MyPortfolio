"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiDownload,
  FiArrowUpRight,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCopy,
  FiCheck,
  FiFileText,
  FiArrowUp,
} from "react-icons/fi";
import {
  FaHtml5,
  FaCss3,
  FaJs,
  FaReact,
  FaNodeJs,
  FaJava,
  FaPhp,
  FaLaravel,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiNextdotjs,
  SiMongodb,
  SiSpringboot,
  SiMysql,
  SiExpress,
  SiPostman,
  SiVercel,
} from "react-icons/si";
import { Award, Code2, Server, Terminal, Globe, Layers, Cpu } from "lucide-react";

import Photo from "./Component/Photo";
import Stats from "./Component/Stats";
import Social from "./Component/Social";
import { ResumeModal } from "./Component/ResumeViewer";
import { Button } from "./Component/ul/button";
import { Input } from "./Component/ul/input";
import { Textarea } from "./Component/ul/textarea";

/* -------------------------------------------------------------------------- */
/*                                    DATA                                    */
/* -------------------------------------------------------------------------- */

const experiences = [
  {
    role: "Software Developer",
    company: "Selsons Software Solution (Startup)",
    location: "Kodambakkam, Chennai",
    period: "Sep 2026 – Present",
    type: "Full-Time",
    summary:
      "Building, maintaining, and shipping production web applications in a fast-paced startup environment.",
    highlights: [
      "Developing and maintaining scalable web applications using PHP and Laravel with clean MVC architecture.",
      "Deploying, configuring, and managing live client websites using Hostinger and Plesk.",
      "Collaborating closely with the engineering team on feature delivery, debugging, and production fixes.",
    ],
    stack: ["PHP", "Laravel", "SQL", "Hostinger", "Plesk", "Git"],
  },
  {
    role: "Frontend / Web Development Intern",
    company: "CodeSoft, SystemTron & Oasis Infobyte",
    location: "Remote",
    period: "Jun 2025 – Jul 2025",
    type: "Internship",
    summary:
      "Focused on responsive UI engineering, REST API integration, and frontend performance optimization.",
    highlights: [
      "Built responsive, interactive user interfaces using React.js, Tailwind CSS, and modern JavaScript.",
      "Integrated backend REST APIs and improved overall site performance, accessibility, and UI/UX.",
      "Assisted in debugging, cross-browser testing, and deploying web applications.",
    ],
    stack: ["React.js", "Tailwind CSS", "JavaScript", "REST APIs", "GitHub"],
  },
  {
    role: "Mathematics Tutor (CBSE, Grades 9–12)",
    company: "Xcel Academy",
    location: "Avadi, Chennai",
    period: "1.5 Years",
    type: "Mentorship",
    summary:
      "Strengthened foundational problem-solving and analytical reasoning for high-school students.",
    highlights: [
      "Simplified complex mathematical concepts into step-by-step mental models.",
      "Improved students' problem-solving speed, logical rigor, and board exam performance.",
    ],
    stack: ["Analytical Thinking", "Problem Solving", "Communication"],
  },
];

const projects = [
  {
    title: "Saferide Guardian",
    category: "Final Year Project",
    description:
      "A commuter safety and security platform built to provide real-time tracking, live monitoring, and rapid emergency response during transit.",
    architecture:
      "React.js client paired with a Node.js & Express backend handling real-time status updates and alert workflows.",
    stack: ["React.js", "Node.js", "Express"],
    image: "/react2.png",
    github: "https://github.com/Divyadharshana5/Saferide",
    live: "",
  },
  {
    title: "CRUD App (SpringBoot)",
    category: "Full-Stack",
    description:
      "A full-stack CRUD management application demonstrating structured backend APIs and seamless frontend state synchronization.",
    architecture:
      "Java Spring Boot REST API connected to a relational SQL database, consumed by a modular React.js interface.",
    stack: ["React.js", "Spring Boot", "Java", "SQL"],
    image: "/react3.png",
    github: "https://github.com/Divyadharshana5/Crud-java",
    live: "",
  },
  {
    title: "Travel Website",
    category: "Frontend",
    description:
      "A responsive, interactive travel discovery interface designed with clean visual hierarchy and smooth navigation.",
    architecture:
      "Component-driven React.js layout styled with Tailwind CSS utility tokens and deployed on Vercel.",
    stack: ["React.js", "Tailwind CSS", "Vercel"],
    image: "/react2.png",
    github: "https://github.com/Divyadharshana5/Travel-website.git",
    live: "https://travelwebsite-divya.vercel.app",
  },
  {
    title: "Estate App",
    category: "Frontend / Full-Stack",
    description:
      "A modern real estate web application featuring structured property listings, clean filtering, and responsive detail cards.",
    architecture:
      "Fast Vite-bundled React frontend with Tailwind CSS styling and production deployment on Vercel.",
    stack: ["Vite", "React.js", "Tailwind CSS"],
    image: "/react3.png",
    github: "https://github.com/Divyadharshana5/Estate_App.git",
    live: "https://estate-app-nu.vercel.app",
  },
  {
    title: "Movieareas API",
    category: "Backend / API",
    description:
      "A RESTful API service supporting full CRUD operations for managing and querying movie records, paired with a React client.",
    architecture:
      "Express.js REST endpoints with structured JSON responses and a React.js interface for live API testing.",
    stack: ["React.js", "Node.js", "Express"],
    image: "/react1.png",
    github: "https://github.com/Divyadharshana5/movieareas-api",
    live: "https://movieareas-api-test.vercel.app",
  },
  {
    title: "Bookstore MERN Stack",
    category: "Full-Stack",
    description:
      "An end-to-end MERN stack bookstore eCommerce platform enabling users to browse, manage, and purchase books.",
    architecture:
      "MongoDB schema design with Express/Node.js APIs and a responsive React.js storefront.",
    stack: ["MongoDB", "Express", "React.js", "Node.js"],
    image: "/react2.png",
    github: "https://github.com/Divyadharshana5/BOOKSTORE-MERN-STACK",
    live: "https://bookstore-mern-stack-mu.vercel.app",
  },
];

const skillCategories = [
  { id: "all", label: "All" },
  { id: "languages", label: "Languages" },
  { id: "frameworks", label: "Frameworks & Libraries" },
  { id: "databases", label: "Databases" },
  { id: "tools", label: "Tools & Hosting" },
];

const skillList = [
  { icon: <FaHtml5 />, name: "HTML5", category: "languages", note: "Semantic markup" },
  { icon: <FaCss3 />, name: "CSS3", category: "languages", note: "Responsive layouts" },
  { icon: <FaJs />, name: "JavaScript", category: "languages", note: "ES6+ & async" },
  { icon: <FaJava />, name: "Java", category: "languages", note: "OOP & backend" },
  { icon: <FaPhp />, name: "PHP", category: "languages", note: "Server-side web" },
  { icon: <FaReact />, name: "React.js", category: "frameworks", note: "Component UI" },
  { icon: <FaLaravel />, name: "Laravel", category: "frameworks", note: "MVC web apps" },
  { icon: <SiSpringboot />, name: "Spring Boot", category: "frameworks", note: "Enterprise APIs" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS", category: "frameworks", note: "Design systems" },
  { icon: <SiNextdotjs />, name: "Next.js", category: "frameworks", note: "App Router SSR" },
  { icon: <FaNodeJs />, name: "Node.js", category: "frameworks", note: "Runtime & APIs" },
  { icon: <SiExpress />, name: "Express.js", category: "frameworks", note: "REST services" },
  { icon: <SiMysql />, name: "SQL", category: "databases", note: "Relational data" },
  { icon: <SiMongodb />, name: "MongoDB", category: "databases", note: "Document NoSQL" },
  { icon: <FaGitAlt />, name: "Git", category: "tools", note: "Version control" },
  { icon: <FaGithub />, name: "GitHub", category: "tools", note: "Collaboration" },
  { icon: <Code2 className="w-6 h-6" />, name: "VS Code", category: "tools", note: "Primary editor" },
  { icon: <SiPostman />, name: "Postman", category: "tools", note: "API testing" },
  { icon: <Terminal className="w-6 h-6" />, name: "Cursor", category: "tools", note: "AI-assisted IDE" },
  { icon: <SiVercel />, name: "Vercel", category: "tools", note: "Frontend cloud" },
  { icon: <Server className="w-6 h-6" />, name: "Render", category: "tools", note: "API hosting" },
  { icon: <Globe className="w-6 h-6" />, name: "Hostinger", category: "tools", note: "Web hosting" },
  { icon: <Server className="w-6 h-6" />, name: "Plesk", category: "tools", note: "Server panel" },
];

const capabilities = [
  {
    icon: <Layers className="w-5 h-5 text-emerald-400" />,
    title: "Full-Stack Web Applications",
    description:
      "End-to-end web products combining React.js or Next.js frontends with PHP/Laravel or Node.js/Express backends and SQL/MongoDB databases.",
  },
  {
    icon: <Cpu className="w-5 h-5 text-cyan-400" />,
    title: "Enterprise Backend & REST APIs",
    description:
      "Clean, maintainable REST APIs and CRUD architectures using Java Spring Boot, Laravel, and Express.js—tested thoroughly with Postman.",
  },
  {
    icon: <Code2 className="w-5 h-5 text-indigo-400" />,
    title: "Modern Frontend & UI Engineering",
    description:
      "Responsive, accessible interfaces built with React.js and Tailwind CSS, focused on clarity, fast load times, and intuitive user flows.",
  },
  {
    icon: <Globe className="w-5 h-5 text-emerald-400" />,
    title: "Deployment, Hosting & Maintenance",
    description:
      "Production deployments and ongoing server management across Vercel, Render, Hostinger, and Plesk with Git-based workflows.",
  },
];

const education = [
  {
    degree: "M.E. Computer Science and Engineering",
    institution: "Pursuing",
    period: "2026 – 2028",
    score: "Postgraduate",
  },
  {
    degree: "B.E. Computer Science and Engineering",
    institution: "Jaya Engineering College",
    period: "2022 – 2026",
    score: "CGPA: 8.61 / 10",
  },
  {
    degree: "HSC (Higher Secondary)",
    institution: "RM Jain Government Girls Higher Secondary School",
    period: "2020 – 2022",
    score: "80%",
  },
  {
    degree: "SSLC (Secondary)",
    institution: "Government Girls High School",
    period: "2019 – 2020",
    score: "83%",
  },
];

const achievements = [
  {
    title: "Smart India Hackathon (SIH) 2024 Finalist",
    detail: "Represented college at the Grand Finale held at IIT Jammu.",
    tag: "National Finalist",
  },
  {
    title: "Fullstack MERN Stack Course",
    detail: "Completed comprehensive full-stack training at Novitech R&D Pvt Ltd.",
    tag: "Certification",
  },
  {
    title: "Web & Frontend Internship Certifications",
    detail:
      "CodeSoft (Frontend), SystemTron (Web Development), Oasis Infobyte (Web Development & Designing).",
    tag: "Internships",
  },
];

/* -------------------------------------------------------------------------- */
/*                               SUB-COMPONENTS                               */
/* -------------------------------------------------------------------------- */

const SectionHeader = ({ eyebrow, title, subtitle }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    className="mb-10 max-w-2xl"
  >
    <p className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-2">
      {eyebrow}
    </p>
    <h2 className="h2 text-zinc-100">{title}</h2>
    {subtitle && (
      <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
        {subtitle}
      </p>
    )}
  </motion.div>
);

const ProjectCard = ({ proj, idx }) => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ rotateX: -(py - 0.5) * 9, rotateY: (px - 0.5) * 9 });
    setGlare({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setGlare((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay: (idx % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.article
        animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
        transition={{
          rotateX: { type: "spring", stiffness: 260, damping: 20 },
          rotateY: { type: "spring", stiffness: 260, damping: 20 },
        }}
        whileHover={{ y: -6 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transformStyle: "preserve-3d" }}
        className="card-surface h-full overflow-hidden flex flex-col justify-between group hover:border-emerald-400/50 hover:shadow-[0_24px_50px_rgba(16,185,129,0.16)] transition-colors duration-300 relative"
      >
        {/* Dynamic 3D Specular Glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: glare.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${glare.x}% ${glare.y}%, rgba(16, 185, 129, 0.14), transparent 65%)`,
          }}
        />
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

        <div>
          <div className="relative h-48 w-full overflow-hidden border-b border-white/10 bg-[#0d0f17]">
            <Image
              src={proj.image}
              alt={proj.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12141e] via-transparent to-transparent" />
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0a0b10]/85 border border-white/15 text-[11px] font-mono text-zinc-200 backdrop-blur-sm">
              {proj.category}
            </span>
          </div>

          <div className="p-6">
            <div className="flex items-start justify-between gap-4 mb-2">
              <h3 className="text-xl font-semibold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                {proj.title}
              </h3>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${proj.title} GitHub`}
                  className="p-2 rounded-lg border border-white/10 bg-white/5 text-zinc-300 hover:text-white hover:border-white/30 transition-colors"
                >
                  <FaGithub className="w-4 h-4" />
                </a>
                {proj.live && (
                  <a
                    href={proj.live}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${proj.title} Live Demo`}
                    className="p-2 rounded-lg border border-emerald-500/35 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-400 hover:text-zinc-950 transition-colors"
                  >
                    <FiArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            <p className="text-sm text-zinc-400 leading-relaxed mb-3">{proj.description}</p>
            <p className="text-xs text-zinc-500 leading-relaxed border-l-2 border-emerald-500/40 pl-3 mb-4">
              <span className="text-zinc-300 font-medium">Architecture: </span>
              {proj.architecture}
            </p>
          </div>
        </div>

        <div className="px-6 pb-6 pt-2 flex flex-wrap gap-2">
          {proj.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[11px] font-mono text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.article>
    </motion.div>
  );
};

/* -------------------------------------------------------------------------- */
/*                                 MAIN PAGE                                  */
/* -------------------------------------------------------------------------- */

export default function Home() {
  const [activeSkillCat, setActiveSkillCat] = useState("all");
  const [activeProjectCat, setActiveProjectCat] = useState("All");
  const [activeExpIdx, setActiveExpIdx] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 450);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    service: "Full-Stack Web Development",
    message: "",
  });

  const filteredSkills =
    activeSkillCat === "all"
      ? skillList
      : skillList.filter((s) => s.category === activeSkillCat);

  const projectFilters = ["All", "Full-Stack", "Frontend", "Backend / API"];
  const filteredProjects =
    activeProjectCat === "All"
      ? projects
      : projects.filter((p) => {
          if (activeProjectCat === "Full-Stack") {
            return p.category.includes("Full-Stack") || p.category.includes("Final Year");
          }
          return p.category.includes(activeProjectCat);
        });

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = "/Resume_2026.pdf";
    a.setAttribute("download", "Divyadharshana_Resume_2026.pdf");
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("divyadharshana3@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText("+91 8489638949");
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("Sending...");
    try {
      const payload = new FormData(e.target);
      payload.append("access_key", "afda82bf-7406-4b80-90e6-4a36e9b02c9f");
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload,
      });
      const data = await response.json();
      if (data.success) {
        setFormStatus("Message sent successfully. I will get back to you soon!");
        e.target.reset();
        setFormData({
          firstname: "",
          lastname: "",
          email: "",
          phone: "",
          service: "Full-Stack Web Development",
          message: "",
        });
      } else {
        setFormStatus(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setFormStatus("Network error. Please email divyadharshana3@gmail.com directly.");
    }
  };

  return (
    <main className="min-h-screen relative">
      {/* =========================== 1. HERO / ABOUT =========================== */}
      <section
        id="about"
        className="scroll-mt-24 pt-12 pb-16 xl:pt-20 xl:pb-24 px-5 xl:px-20 container mx-auto"
      >
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:w-[62%] text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono text-emerald-300 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Software Developer · Selsons Software Solution
            </motion.div>

            <h1 className="h1 text-zinc-100">
              Engineering reliable <span className="grad-text">web applications</span> with clean
              architecture.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              I&apos;m <strong className="text-zinc-100 font-medium">Divyadharshana P</strong>, a
              Software Developer based in Chennai with hands-on experience in{" "}
              <span className="text-zinc-200">React.js, PHP, Laravel, Java Spring Boot</span>, and
              the <span className="text-zinc-200">MERN stack</span>. Currently building production
              web applications at a startup while pursuing my{" "}
              <span className="text-zinc-200">M.E. in Computer Science and Engineering</span>.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
              <Button
                onClick={() => setResumeOpen(true)}
                className="rounded-full px-5 py-2.5 bg-emerald-400 text-zinc-950 hover:bg-emerald-300 font-semibold text-sm flex items-center gap-2 shadow-[0_0_24px_rgba(16,185,129,0.28)] transition-all"
              >
                <FiFileText className="w-4 h-4" />
                <span>View Resume</span>
              </Button>
              <Button
                onClick={handleDownload}
                variant="outline"
                className="rounded-full px-5 py-2.5 border-white/15 bg-white/5 text-zinc-100 hover:border-emerald-400/50 hover:bg-white/10 font-medium text-sm flex items-center gap-2 transition-all"
              >
                <span>Download PDF</span>
                <FiDownload className="w-4 h-4" />
              </Button>
              <a
                href="#projects"
                className="rounded-full px-5 py-2.5 border border-white/15 bg-white/5 text-zinc-100 hover:border-emerald-400/50 hover:bg-white/10 text-sm font-medium inline-flex items-center gap-2 transition-all"
              >
                <span>Projects</span>
                <FiArrowUpRight className="w-4 h-4" />
              </a>
              <div className="lg:ml-1">
                <Social
                  containerStyles="flex gap-2.5"
                  iconStyles="w-9 h-9 border border-white/15 bg-white/5 rounded-full flex justify-center items-center text-zinc-300 text-sm hover:border-emerald-400 hover:text-emerald-400 hover:shadow-[0_0_15px_rgba(16,185,129,0.25)] transition-all"
                />
              </div>
            </div>
          </motion.div>

          <div className="w-full lg:w-[34%] flex justify-center">
            <Photo />
          </div>
        </div>

        <Stats />
      </section>

      {/* =========================== 2. EXPERIENCE =========================== */}
      <section
        id="experience"
        className="scroll-mt-24 py-16 xl:py-24 px-5 xl:px-20 container mx-auto border-t border-white/10"
      >
        <SectionHeader
          eyebrow="01 / Experience"
          title="Where I've built & contributed"
          subtitle="Production startup engineering, frontend internships, and technical mentorship—select a role to inspect responsibilities and stack."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Role Selector */}
          <div className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
            {experiences.map((exp, idx) => {
              const isActive = activeExpIdx === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveExpIdx(idx)}
                  className={`relative text-left px-4 py-3.5 rounded-xl border transition-all shrink-0 lg:shrink lg:w-full ${
                    isActive
                      ? "bg-emerald-500/10 border-emerald-400/40 text-zinc-100 shadow-[0_8px_24px_rgba(16,185,129,0.12)]"
                      : "bg-white/[0.02] border-white/10 text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="expActiveBar"
                      className="hidden lg:block absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-emerald-400"
                    />
                  )}
                  <div className="text-sm font-semibold truncate">{exp.company}</div>
                  <div className="text-xs font-mono text-emerald-400/90 mt-0.5">{exp.period}</div>
                </button>
              );
            })}
          </div>

          {/* Animated Role Details Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExpIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="card-surface p-6 sm:p-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-semibold text-zinc-100">
                        {experiences[activeExpIdx].role}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                        {experiences[activeExpIdx].type}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-300 mt-1">
                      {experiences[activeExpIdx].company}{" "}
                      <span className="text-zinc-600">·</span>{" "}
                      <span className="text-zinc-400">{experiences[activeExpIdx].location}</span>
                    </p>
                  </div>
                  <span className="font-mono text-xs text-zinc-300 bg-white/5 border border-white/10 px-3 py-1 rounded-full self-start shrink-0">
                    {experiences[activeExpIdx].period}
                  </span>
                </div>

                <p className="text-sm text-zinc-400 mb-5">
                  {experiences[activeExpIdx].summary}
                </p>

                <ul className="space-y-2.5 mb-6">
                  {experiences[activeExpIdx].highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {experiences[activeExpIdx].stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =========================== 3. PROJECTS =========================== */}
      <section
        id="projects"
        className="scroll-mt-24 py-16 xl:py-24 px-5 xl:px-20 container mx-auto border-t border-white/10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-2">
              02 / Selected Work
            </p>
            <h2 className="h2 text-zinc-100">Projects &amp; engineering architecture</h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
              Each project highlights the problem solved, the underlying architecture, and direct
              links to source code or live deployments.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {projectFilters.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveProjectCat(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border ${
                  activeProjectCat === cat
                    ? "bg-emerald-400 text-zinc-950 border-emerald-400 font-semibold shadow-[0_0_16px_rgba(16,185,129,0.3)]"
                    : "bg-white/5 text-zinc-300 border-white/10 hover:text-white hover:border-white/25"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((proj, idx) => (
            <ProjectCard key={proj.title} proj={proj} idx={idx} />
          ))}
        </div>
      </section>

      {/* =========================== 4. SKILL SETS & CAPABILITIES =========================== */}
      <section
        id="skills"
        className="scroll-mt-24 py-16 xl:py-24 px-5 xl:px-20 container mx-auto border-t border-white/10"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-2">
              03 / Skill Sets
            </p>
            <h2 className="h2 text-zinc-100">Technical stack &amp; tools</h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
              Languages, frameworks, databases, and deployment platforms I use to build and ship
              full-stack applications.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveSkillCat(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border ${
                  activeSkillCat === cat.id
                    ? "bg-emerald-400 text-zinc-950 border-emerald-400 font-semibold shadow-[0_0_16px_rgba(16,185,129,0.3)]"
                    : "bg-white/5 text-zinc-300 border-white/10 hover:text-white hover:border-white/25"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 mb-16">
          {filteredSkills.map((skill) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -3, scale: 1.02 }}
              transition={{ duration: 0.22 }}
              className="card-surface p-4 flex flex-col items-start gap-2.5 hover:border-emerald-400/50 hover:shadow-[0_10px_25px_rgba(16,185,129,0.12)] transition-all group"
            >
              <div className="text-2xl text-zinc-400 group-hover:text-emerald-400 transition-colors">
                {skill.icon}
              </div>
              <div>
                <div className="text-sm font-medium text-zinc-100">{skill.name}</div>
                <div className="text-[11px] font-mono text-zinc-500">{skill.note}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="pt-10 border-t border-white/10">
          <h3 className="text-xl font-semibold text-zinc-100 mb-6">How I help teams</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {capabilities.map((cap, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -3 }}
                className="card-surface p-6 flex items-start gap-4 hover:border-white/20 transition-all"
              >
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 shrink-0">
                  {cap.icon}
                </div>
                <div>
                  <h4 className="text-base font-semibold text-zinc-100 mb-1.5">{cap.title}</h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">{cap.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================== 5. EDUCATION & ACHIEVEMENTS =========================== */}
      <section
        id="education"
        className="scroll-mt-24 py-16 xl:py-24 px-5 xl:px-20 container mx-auto border-t border-white/10"
      >
        <SectionHeader
          eyebrow="04 / Background"
          title="Education, achievements & certifications"
          subtitle="Academic foundation in Computer Science paired with national hackathon recognition and full-stack certifications."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="card-surface p-6 sm:p-8"
          >
            <h3 className="text-lg font-semibold text-zinc-100 mb-6">Education</h3>
            <div className="space-y-6 border-l border-white/15 pl-5">
              {education.map((edu, idx) => (
                <div key={idx} className="relative">
                  <span className="absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#12141e] border-2 border-emerald-400" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-emerald-400">{edu.period}</span>
                    <span className="font-mono text-xs text-zinc-400">{edu.score}</span>
                  </div>
                  <h4 className="text-base font-medium text-zinc-100 mt-1">{edu.degree}</h4>
                  <p className="text-sm text-zinc-400">{edu.institution}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="flex flex-col gap-6"
          >
            <div className="card-surface p-6 sm:p-8 flex-1">
              <h3 className="text-lg font-semibold text-zinc-100 mb-5">
                Achievements &amp; Certifications
              </h3>
              <div className="space-y-4">
                {achievements.map((ach, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex items-start gap-3.5 hover:border-emerald-500/30 transition-colors"
                  >
                    <Award className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-sm font-semibold text-zinc-100">{ach.title}</h4>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-zinc-200">
                          {ach.tag}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-1 leading-relaxed">
                        {ach.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-surface p-5 flex items-center justify-between gap-4">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                Languages
              </span>
              <span className="text-sm text-zinc-200 text-right">
                English (Fluent) · Tamil, Malayalam (Native)
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================== 6. CONTACT =========================== */}
      <section
        id="contact"
        className="scroll-mt-24 py-16 xl:py-24 px-5 xl:px-20 container mx-auto border-t border-white/10"
      >
        <SectionHeader
          eyebrow="05 / Contact"
          title="Let's build something together"
          subtitle="Open to full-stack engineering roles, freelance web applications, and technical collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="card-surface p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-emerald-400 shrink-0">
                  <FiMail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-zinc-500">Email</p>
                  <p className="text-sm text-zinc-200 truncate">divyadharshana3@gmail.com</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 rounded-lg border border-white/10 bg-white/5 text-zinc-300 hover:text-white transition-colors shrink-0"
                title="Copy email"
              >
                {copiedEmail ? (
                  <FiCheck className="w-4 h-4 text-emerald-400" />
                ) : (
                  <FiCopy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="card-surface p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-emerald-400 shrink-0">
                  <FiPhone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-mono text-zinc-500">Phone</p>
                  <p className="text-sm text-zinc-200">+91 8489638949</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyPhone}
                className="p-2 rounded-lg border border-white/10 bg-white/5 text-zinc-300 hover:text-white transition-colors shrink-0"
                title="Copy phone"
              >
                {copiedPhone ? (
                  <FiCheck className="w-4 h-4 text-emerald-400" />
                ) : (
                  <FiCopy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="card-surface p-5 flex items-center gap-3.5">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-emerald-400 shrink-0">
                <FiMapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-mono text-zinc-500">Location</p>
                <p className="text-sm text-zinc-200">Chennai, Tamil Nadu, India</p>
              </div>
            </div>

            {/* Recruiter Quick Resume Card */}
            <div className="card-surface p-5 space-y-3 border-emerald-500/20">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                  Recruiter Quick Access
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Open to Full-Stack &amp; Software Developer roles. Grab my 2026 resume directly:
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-400 text-zinc-950 hover:bg-emerald-300 text-xs font-semibold transition-colors"
                >
                  <FiFileText className="w-3.5 h-3.5" />
                  <span>View Resume</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/15 bg-white/5 text-zinc-200 hover:border-emerald-400/50 text-xs font-medium transition-colors"
                >
                  <FiDownload className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 card-surface p-6 sm:p-8 flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                type="text"
                name="firstname"
                placeholder="First name"
                required
                value={formData.firstname}
                onChange={handleInputChange}
                className="bg-[#0a0b10]/75 border-white/10 focus:border-emerald-400"
              />
              <Input
                type="text"
                name="lastname"
                placeholder="Last name"
                value={formData.lastname}
                onChange={handleInputChange}
                className="bg-[#0a0b10]/75 border-white/10 focus:border-emerald-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                type="email"
                name="email"
                placeholder="Email address"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="bg-[#0a0b10]/75 border-white/10 focus:border-emerald-400"
              />
              <Input
                type="tel"
                name="phone"
                placeholder="Phone number (optional)"
                value={formData.phone}
                onChange={handleInputChange}
                className="bg-[#0a0b10]/75 border-white/10 focus:border-emerald-400"
              />
            </div>

            <Textarea
              name="message"
              placeholder="Tell me about your project, role, or idea..."
              required
              value={formData.message}
              onChange={handleInputChange}
              className="min-h-[130px] bg-[#0a0b10]/75 border-white/10 focus:border-emerald-400"
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <Button
                type="submit"
                className="rounded-full px-7 py-2.5 bg-emerald-400 text-zinc-950 hover:bg-emerald-300 font-semibold text-sm transition-all self-start shadow-[0_0_20px_rgba(16,185,129,0.25)]"
              >
                Send message
              </Button>
              {formStatus && (
                <p className="text-xs font-mono text-emerald-400">{formStatus}</p>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-5 xl:px-20 container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <span>© {new Date().getFullYear()} Divyadharshana P. All rights reserved.</span>
        <span className="font-mono">Built with Next.js · Tailwind CSS · Framer Motion</span>
      </footer>

      {/* On-Screen Resume PDF Loader Modal */}
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Back to Top Floating Button */}
      {showTopBtn && (
        <motion.button
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-emerald-400 text-zinc-950 shadow-[0_0_24px_rgba(16,185,129,0.4)] hover:bg-emerald-300 transition-colors"
        >
          <FiArrowUp className="w-4 h-4" />
        </motion.button>
      )}
    </main>
  );
}
