"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import {
  FiDownload,
  FiExternalLink,
  FiFileText,
  FiMail,
  FiPhone,
  FiMapPin,
  FiX,
  FiEye,
  FiCode,
} from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const RESUME_DATA = {
  name: "Divyadharshana P",
  role: "Software Developer",
  email: "divyadharshana3@gmail.com",
  phone: "+91 8489638949",
  location: "Chennai, Tamil Nadu",
  linkedin: "https://linkedin.com/in/divyadharshana5",
  github: "https://github.com/Divyadharshana5",
  objective:
    "Software Developer with hands-on experience in React.js, PHP and Laravel. Eager to build scalable, efficient and innovative web applications while pursuing higher studies.",
  education: [
    {
      title: "M.E. Computer Science and Engineering (Pursuing)",
      place: "Postgraduate",
      period: "2026 – 2028",
    },
    {
      title: "B.E. Computer Science and Engineering",
      place: "Jaya Engineering College — CGPA: 8.61 / 10",
      period: "2022 – 2026",
    },
    {
      title: "HSC — 80%",
      place: "RM Jain Government Girls Higher Secondary School",
      period: "2020 – 2022",
    },
    {
      title: "SSLC — 83%",
      place: "Government Girls High School",
      period: "2019 – 2020",
    },
  ],
  experience: [
    {
      role: "Software Developer",
      org: "Selsons Software Solution (Startup), Kodambakkam, Chennai",
      period: "Sep 2026 – Present",
      points: [
        "Developing and maintaining web applications using PHP and Laravel in a fast-paced startup environment.",
        "Deploying and managing websites using Hostinger and Plesk; collaborating with the team on features and bug fixes.",
      ],
    },
    {
      role: "Frontend / Web Development Intern",
      org: "CodeSoft, SystemTron, Oasis Infobyte",
      period: "Jun 2025 – Jul 2025",
      points: [
        "Built responsive, interactive UIs with React.js, Tailwind CSS and JavaScript; integrated APIs and improved site performance and UI/UX.",
        "Assisted in debugging, testing and deployment of web applications.",
      ],
    },
    {
      role: "Mathematics Tutor (CBSE, Grades 9–12)",
      org: "Xcel Academy, Avadi",
      period: "1.5 Years",
      points: [
        "Simplified complex concepts and improved students' problem-solving skills and exam performance.",
      ],
    },
  ],
  projects: [
    {
      name: "Saferide Guardian",
      stack: "React.js, Node.js, Express — Final Year Project",
      url: "https://github.com/Divyadharshana5/Saferide",
    },
    {
      name: "CRUD App",
      stack: "React.js, SpringBoot — full-stack CRUD application",
      url: "https://github.com/Divyadharshana5/Crud-java",
    },
    {
      name: "Travel Website",
      stack: "React.js, Tailwind CSS — responsive, interactive UI",
      url: "https://travelwebsite-divya.vercel.app",
    },
    {
      name: "Estate App",
      stack: "Vite, Tailwind CSS — real estate app with property listings",
      url: "https://estate-app-nu.vercel.app",
    },
    {
      name: "Movieareas API",
      stack: "React.js, Node.js, Express — REST API with CRUD operations",
      url: "https://movieareas-api-test.vercel.app",
    },
  ],
  skills: [
    { group: "Languages", items: ["HTML", "CSS", "JavaScript", "Java", "PHP"] },
    {
      group: "Frameworks & Libraries",
      items: ["React.js", "Laravel", "SpringBoot", "Tailwind CSS"],
    },
    { group: "Databases", items: ["SQL", "MongoDB"] },
    {
      group: "Tools & Cloud",
      items: ["Git", "GitHub", "VS Code", "Postman", "Cursor", "Vercel", "Render", "Hostinger", "Plesk"],
    },
  ],
  achievements: [
    "Smart India Hackathon (SIH) 2024 Finalist — Grand Finale held at IIT Jammu.",
    "Fullstack MERN Stack Course — Novitech R&D Pvt Ltd.",
    "Internship certifications — CodeSoft (Frontend), SystemTron (Web Development), Oasis Infobyte (Web Development & Designing).",
  ],
  languages: "English (Fluent), Tamil, Malayalam (Native)",
};

export const ResumeViewerFrame = ({ maxHeightClass = "max-h-[76vh]" }) => {
  const [viewMode, setViewMode] = useState("elegant"); // "elegant" | "pdf"
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), viewMode === "elegant" ? 320 : 1500);
    return () => clearTimeout(timer);
  }, [viewMode]);

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = "/Resume_2026.pdf";
    a.setAttribute("download", "Divyadharshana_Resume_2026.pdf");
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="card-surface overflow-hidden flex flex-col">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10 bg-[#0d0f17]">
        <div className="flex items-center gap-2.5 text-xs font-mono text-zinc-300">
          <FiFileText className="w-4 h-4 text-emerald-400" />
          <span>Resume_2026.pdf</span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 text-[10px]">
            2026 Edition
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* View Mode Toggle */}
          <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.03] p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("elegant")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                viewMode === "elegant"
                  ? "bg-emerald-400 text-zinc-950 font-semibold"
                  : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              <FiEye className="w-3.5 h-3.5" />
              <span>Interactive CV</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("pdf")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                viewMode === "pdf"
                  ? "bg-emerald-400 text-zinc-950 font-semibold"
                  : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              <FiCode className="w-3.5 h-3.5" />
              <span>Raw PDF</span>
            </button>
          </div>

          <a
            href="/Resume_2026.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-xs font-medium text-zinc-200 hover:border-white/30 transition-colors"
          >
            <span>Open Tab</span>
            <FiExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-400 text-zinc-950 hover:bg-emerald-300 text-xs font-semibold transition-colors shadow-[0_0_16px_rgba(16,185,129,0.25)]"
          >
            <FiDownload className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className={`relative w-full ${maxHeightClass} overflow-y-auto bg-[#0a0b10]`}>
        {loading && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#0a0b10]/95 backdrop-blur-sm min-h-[260px]">
            <div className="w-9 h-9 rounded-full border-2 border-emerald-400/25 border-t-emerald-400 animate-spin" />
            <p className="font-mono text-xs text-emerald-300 tracking-wider">
              Loading Resume_2026.pdf...
            </p>
          </div>
        )}

        {viewMode === "pdf" ? (
          <iframe
            src="/Resume_2026.pdf#view=FitH"
            title="Divyadharshana P Resume 2026"
            onLoad={() => setLoading(false)}
            className="w-full h-[72vh] border-0"
          />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="p-6 sm:p-10 max-w-4xl mx-auto space-y-8"
          >
            {/* CV Header */}
            <div className="pb-6 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                  Curriculum Vitae · 2026
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-zinc-100 mt-1">
                  {RESUME_DATA.name}
                </h2>
                <p className="text-sm text-zinc-400 mt-1">{RESUME_DATA.role}</p>
              </div>

              <div className="flex flex-col sm:items-end gap-1.5 text-xs text-zinc-300 font-mono">
                <span className="inline-flex items-center gap-2">
                  <FiMail className="text-emerald-400" /> {RESUME_DATA.email}
                </span>
                <span className="inline-flex items-center gap-2">
                  <FiPhone className="text-emerald-400" /> {RESUME_DATA.phone}
                </span>
                <span className="inline-flex items-center gap-2">
                  <FiMapPin className="text-emerald-400" /> {RESUME_DATA.location}
                </span>
                <div className="flex items-center gap-3 pt-1">
                  <a
                    href={RESUME_DATA.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-400 hover:underline"
                  >
                    <FaLinkedin /> LinkedIn
                  </a>
                  <a
                    href={RESUME_DATA.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-400 hover:underline"
                  >
                    <FaGithub /> GitHub
                  </a>
                </div>
              </div>
            </div>

            {/* Career Objective */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-2">
                Career Objective
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {RESUME_DATA.objective}
              </p>
            </div>

            {/* Experience */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-4">
                Experience
              </h3>
              <div className="space-y-5">
                {RESUME_DATA.experience.map((exp, idx) => (
                  <div
                    key={idx}
                    className="p-4 sm:p-5 rounded-xl bg-white/[0.03] border border-white/10"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                      <div>
                        <h4 className="text-base font-semibold text-zinc-100">{exp.role}</h4>
                        <p className="text-xs text-cyan-300 font-mono">{exp.org}</p>
                      </div>
                      <span className="text-xs font-mono text-zinc-400">{exp.period}</span>
                    </div>
                    <ul className="space-y-1.5 mt-2">
                      {exp.points.map((pt, i) => (
                        <li key={i} className="text-xs sm:text-sm text-zinc-300 flex gap-2">
                          <span className="text-emerald-400">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-3">
                  Education
                </h3>
                <div className="space-y-3 border-l border-white/15 pl-4">
                  {RESUME_DATA.education.map((edu, idx) => (
                    <div key={idx}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-zinc-100">{edu.title}</span>
                        <span className="text-[11px] font-mono text-emerald-400 shrink-0">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400">{edu.place}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-3">
                  Technical Skills
                </h3>
                <div className="space-y-3">
                  {RESUME_DATA.skills.map((grp) => (
                    <div key={grp.group}>
                      <span className="text-xs font-mono text-zinc-400 block mb-1.5">
                        {grp.group}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {grp.items.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-200"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Projects */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-3">
                Projects
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {RESUME_DATA.projects.map((p) => (
                  <a
                    key={p.name}
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-emerald-400/40 transition-colors flex items-start justify-between gap-2 group"
                  >
                    <div>
                      <div className="text-sm font-semibold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                        {p.name}
                      </div>
                      <div className="text-xs text-zinc-400 mt-0.5">{p.stack}</div>
                    </div>
                    <FiExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-400 shrink-0 mt-1" />
                  </a>
                ))}
              </div>
            </div>

            {/* Achievements & Languages */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-white/10">
              <div className="md:col-span-2">
                <h3 className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-2">
                  Achievements &amp; Certifications
                </h3>
                <ul className="space-y-1.5">
                  {RESUME_DATA.achievements.map((a, i) => (
                    <li key={i} className="text-xs sm:text-sm text-zinc-300 flex gap-2">
                      <span className="text-emerald-400">•</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-2">
                  Languages
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300">{RESUME_DATA.languages}</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export const ResumeModal = ({ open, onClose }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open || !mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl relative"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close resume viewer"
          className="absolute -top-11 right-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-zinc-200 hover:bg-white/20 transition-colors"
        >
          <span>Close</span>
          <FiX className="w-4 h-4" />
        </button>
        <ResumeViewerFrame maxHeightClass="max-h-[82vh]" />
      </motion.div>
    </div>,
    document.body
  );
};
