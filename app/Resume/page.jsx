"use client";

import { useState } from "react";
import { motion } from "framer-motion";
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
import { Award, Code2, Server, Terminal, Globe } from "lucide-react";
import { ResumeViewerFrame } from "../Component/ResumeViewer";

const about = {
  info: [
    { fieldName: "Name", fieldValue: "Divyadharshana P" },
    { fieldName: "Role", fieldValue: "Software Developer" },
    { fieldName: "Location", fieldValue: "Chennai, Tamil Nadu" },
    { fieldName: "Email", fieldValue: "divyadharshana3@gmail.com" },
    { fieldName: "Phone", fieldValue: "+91 8489638949" },
    { fieldName: "Languages", fieldValue: "English (Fluent), Tamil, Malayalam" },
  ],
};

const experience = [
  {
    company: "Selsons Software Solution (Startup), Kodambakkam, Chennai",
    position: "Software Developer",
    duration: "Sep 2026 – Present",
    highlights: [
      "Developing and maintaining web applications using PHP and Laravel in a fast-paced startup environment.",
      "Deploying and managing websites using Hostinger and Plesk; collaborating with the team on features and bug fixes.",
    ],
  },
  {
    company: "CodeSoft, SystemTron, Oasis Infobyte",
    position: "Frontend / Web Development Intern",
    duration: "Jun 2025 – Jul 2025",
    highlights: [
      "Built responsive, interactive UIs with React.js, Tailwind CSS and JavaScript; integrated APIs and improved site performance and UI/UX.",
      "Assisted in debugging, testing and deployment of web applications.",
    ],
  },
  {
    company: "Xcel Academy, Avadi",
    position: "Mathematics Tutor (CBSE, Grades 9–12)",
    duration: "1.5 Years",
    highlights: [
      "Simplified complex concepts and improved students' problem-solving skills and exam performance.",
    ],
  },
];

const education = [
  {
    institution: "M.E. Computer Science and Engineering (Pursuing)",
    degree: "Master of Engineering — CSE",
    duration: "2026 – 2028",
  },
  {
    institution: "Jaya Engineering College — CGPA: 8.61 / 10",
    degree: "B.E. Computer Science and Engineering",
    duration: "2022 – 2026",
  },
  {
    institution: "RM Jain Government Girls Higher Secondary School — 80%",
    degree: "HSC (Higher Secondary)",
    duration: "2020 – 2022",
  },
  {
    institution: "Government Girls High School — 83%",
    degree: "SSLC (Secondary)",
    duration: "2019 – 2020",
  },
];

const achievements = [
  {
    title: "Smart India Hackathon (SIH) 2024 Finalist",
    detail: "Grand Finale held at IIT Jammu",
    tag: "Hackathon",
  },
  {
    title: "Fullstack MERN Stack Course",
    detail: "Novitech R&D Pvt Ltd",
    tag: "Certification",
  },
  {
    title: "Internship Certifications",
    detail: "CodeSoft (Frontend), SystemTron (Web Development), Oasis Infobyte (Web Development & Designing)",
    tag: "Internships",
  },
];

const skillCategories = [
  { id: "all", label: "All Skills" },
  { id: "languages", label: "Languages" },
  { id: "frameworks", label: "Frameworks & Libraries" },
  { id: "databases", label: "Databases" },
  { id: "tools", label: "Tools & Hosting" },
];

const skillList = [
  // Languages
  { icon: <FaHtml5 />, name: "HTML5", category: "languages", level: "Core" },
  { icon: <FaCss3 />, name: "CSS3", category: "languages", level: "Core" },
  { icon: <FaJs />, name: "JavaScript", category: "languages", level: "Core" },
  { icon: <FaJava />, name: "Java", category: "languages", level: "Core" },
  { icon: <FaPhp />, name: "PHP", category: "languages", level: "Core" },
  // Frameworks & Libraries
  { icon: <FaReact />, name: "React.js", category: "frameworks", level: "Primary" },
  { icon: <FaLaravel />, name: "Laravel", category: "frameworks", level: "Primary" },
  { icon: <SiSpringboot />, name: "Spring Boot", category: "frameworks", level: "Backend" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS", category: "frameworks", level: "Styling" },
  { icon: <SiNextdotjs />, name: "Next.js", category: "frameworks", level: "Fullstack" },
  { icon: <FaNodeJs />, name: "Node.js", category: "frameworks", level: "Backend" },
  { icon: <SiExpress />, name: "Express.js", category: "frameworks", level: "API" },
  // Databases
  { icon: <SiMysql />, name: "SQL", category: "databases", level: "Relational" },
  { icon: <SiMongodb />, name: "MongoDB", category: "databases", level: "NoSQL" },
  // Tools & Hosting
  { icon: <FaGitAlt />, name: "Git", category: "tools", level: "VCS" },
  { icon: <FaGithub />, name: "GitHub", category: "tools", level: "VCS" },
  { icon: <Code2 className="w-8 h-8" />, name: "VS Code", category: "tools", level: "IDE" },
  { icon: <SiPostman />, name: "Postman", category: "tools", level: "API Testing" },
  { icon: <Terminal className="w-8 h-8" />, name: "Cursor", category: "tools", level: "AI IDE" },
  { icon: <SiVercel />, name: "Vercel", category: "tools", level: "Cloud" },
  { icon: <Server className="w-8 h-8" />, name: "Render", category: "tools", level: "Cloud" },
  { icon: <Globe className="w-8 h-8" />, name: "Hostinger", category: "tools", level: "Hosting" },
  { icon: <Server className="w-8 h-8" />, name: "Plesk", category: "tools", level: "Panel" },
];

const Resume = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills =
    activeCategory === "all"
      ? skillList
      : skillList.filter((s) => s.category === activeCategory);

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-40 left-0 w-[500px] h-[500px] bg-accent-violet/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-40 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-5 xl:px-20 z-10 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-sm tracking-wide text-accent uppercase mb-2">
            // Resume &amp; Skill Sets
          </p>
          <h2 className="text-4xl xl:text-5xl font-bold text-white tracking-tight max-w-3xl mb-4">
            From smart logic to <span className="grad-text">scalable web systems</span>.
          </h2>
          <p className="text-zinc-400 max-w-2xl text-sm sm:text-base">
            Software Developer with hands-on experience in React.js, PHP, Laravel, Java &amp; MERN
            stack—building scalable, efficient web applications while pursuing M.E. CSE.
          </p>
        </motion.div>

        {/* On-Screen PDF Resume Loader */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-10"
        >
          <ResumeViewerFrame heightClass="h-[72vh]" />
        </motion.div>

        {/* Skill Sets Section */}
        <motion.div
          id="skills"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 pt-12 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="font-mono text-xs text-accent uppercase tracking-widest">
                Technical Arsenal
              </span>
              <h3 className="text-3xl font-bold text-white mt-1">Skill Sets</h3>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {skillCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all border ${
                    activeCategory === cat.id
                      ? "bg-accent text-black border-accent font-semibold shadow-[0_0_15px_rgba(0,255,153,0.35)]"
                      : "bg-white/[0.03] text-zinc-400 border-white/10 hover:border-accent/40 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="bg-white/[0.03] border border-white/10 rounded-xl p-5 flex flex-col items-center justify-center gap-3 hover:border-accent hover:bg-accent/5 hover:shadow-[0_0_20px_rgba(0,255,153,0.12)] transition-all group"
              >
                <div className="text-3xl text-zinc-400 group-hover:text-accent transition-colors">
                  {skill.icon}
                </div>
                <div className="text-center">
                  <span className="block text-xs font-mono font-semibold text-zinc-200 group-hover:text-white">
                    {skill.name}
                  </span>
                  <span className="block text-[10px] font-mono text-zinc-500 mt-0.5">
                    {skill.level}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Experience Section */}
        <div className="mt-20 pt-12 border-t border-white/10">
          <span className="font-mono text-xs text-accent uppercase tracking-widest">
            Career Timeline
          </span>
          <h3 className="text-3xl font-bold text-white mt-1 mb-8">Experience</h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {experience.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
                className="bg-white/[0.03] border border-white/10 hover:border-accent/40 rounded-2xl p-6 flex flex-col justify-between gap-4 transition-all"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent font-mono text-xs mb-3">
                    {item.duration}
                  </span>
                  <h4 className="text-lg font-semibold text-white">{item.position}</h4>
                  <p className="text-xs font-mono text-accent-cyan mt-1">{item.company}</p>
                </div>
                <ul className="space-y-2 text-sm text-zinc-400 list-disc list-inside">
                  {item.highlights.map((pt, i) => (
                    <li key={i} className="leading-relaxed">
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Timeline */}
        <div className="mt-20 pt-12 border-t border-white/10">
          <span className="font-mono text-xs text-accent-cyan uppercase tracking-widest">
            Academic Background
          </span>
          <h3 className="text-3xl font-bold text-white mt-1 mb-10">Education</h3>

          <div className="relative mx-auto max-w-4xl">
            <div className="absolute left-[18px] top-3 h-[calc(100%-24px)] w-px bg-white/10 sm:left-1/2" />
            <div className="space-y-12">
              {education.map((item, idx) => (
                <motion.div
                  key={`edu-${idx}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className={`group relative flex flex-col gap-2 pl-12 sm:w-1/2 sm:pl-0 ${
                    idx % 2 === 0
                      ? "sm:pr-12 sm:text-right sm:mr-auto"
                      : "sm:pl-12 sm:ml-auto"
                  }`}
                >
                  <span
                    className={`absolute top-1.5 h-4 w-4 rounded-full border-2 transition-all duration-500 left-[11px] bg-[#030305] border-accent-cyan shadow-[0_0_15px_rgba(34,211,238,0.5)] ${
                      idx % 2 === 0 ? "sm:left-auto sm:-right-2" : "sm:-left-2"
                    }`}
                  />
                  <span className="font-mono text-2xl font-bold text-zinc-600 group-hover:grad-text transition-all duration-500">
                    {item.duration}
                  </span>
                  <h4 className="text-lg font-semibold text-white group-hover:text-accent transition-colors">
                    {item.degree}
                  </h4>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    {item.institution}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Achievements & Certifications */}
        <div className="mt-20 pt-12 border-t border-white/10">
          <span className="font-mono text-xs text-accent-violet uppercase tracking-widest">
            Milestones
          </span>
          <h3 className="text-3xl font-bold text-white mt-1 mb-8">
            Achievements &amp; Certifications
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((ach, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="bg-white/[0.03] border border-white/10 hover:border-accent-violet/50 rounded-2xl p-6 flex flex-col gap-3 transition-all"
              >
                <div className="flex items-center justify-between">
                  <Award className="w-6 h-6 text-accent" />
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                    {ach.tag}
                  </span>
                </div>
                <h4 className="text-base font-semibold text-white">{ach.title}</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">{ach.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Info Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 pt-12 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {about.info.map((info, idx) => (
            <div
              key={idx}
              className="bg-[#08080c] border border-white/10 rounded-xl p-4 flex items-center justify-between gap-4"
            >
              <span className="text-zinc-500 text-xs font-mono uppercase">{info.fieldName}</span>
              <span className="text-white font-mono text-xs sm:text-sm text-right truncate">
                {info.fieldValue}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
