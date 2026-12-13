"use client";

import { motion } from "framer-motion";
import React, { useState } from "react";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import Image from "next/image";

const projects = [
  {
    num: "01",
    category: "Final Year Project",
    title: "Saferide Guardian",
    description:
      "Final Year Project focused on commuter safety and security—providing real-time tracking, monitoring, and emergency response features during transit.",
    stack: [{ name: "React.js" }, { name: "Node.js" }, { name: "Express" }],
    image: "/react2.png",
    live: "",
    github: "https://github.com/Divyadharshana5/Saferide",
    file: "SaferideGuardian.jsx",
  },
  {
    num: "02",
    category: "Fullstack",
    title: "CRUD App (SpringBoot)",
    description:
      "Full-stack CRUD application built with React.js and Java Spring Boot demonstrating clean RESTful architecture and database persistence.",
    stack: [{ name: "React.js" }, { name: "SpringBoot" }, { name: "Java" }, { name: "SQL" }],
    image: "/react3.png",
    live: "",
    github: "https://github.com/Divyadharshana5/Crud-java",
    file: "CrudJava.java",
  },
  {
    num: "03",
    category: "Frontend",
    title: "Travel Website",
    description:
      "Responsive, interactive UI designed to inspire exploration—featuring destination cards, smooth navigation, and modern landing sections.",
    stack: [{ name: "React.js" }, { name: "Tailwind CSS" }],
    image: "/react2.png",
    live: "https://travelwebsite-divya.vercel.app",
    github: "https://github.com/Divyadharshana5/Travel-website.git",
    file: "TravelWebsite.jsx",
  },
  {
    num: "04",
    category: "Frontend / Fullstack",
    title: "Estate App",
    description:
      "Real estate application with property listings, interactive search, and responsive property detail views built with Vite and Tailwind CSS.",
    stack: [{ name: "Vite" }, { name: "React.js" }, { name: "Tailwind CSS" }],
    image: "/react3.png",
    live: "https://estate-app-nu.vercel.app",
    github: "https://github.com/Divyadharshana5/Estate_App.git",
    file: "EstateApp.jsx",
  },
  {
    num: "05",
    category: "Fullstack / API",
    title: "Movieareas API",
    description:
      "REST API with full CRUD operations for managing and retrieving movie data efficiently, paired with a React.js interface.",
    stack: [{ name: "React.js" }, { name: "Node.js" }, { name: "Express" }],
    image: "/react1.png",
    live: "https://movieareas-api-test.vercel.app",
    github: "https://github.com/Divyadharshana5/movieareas-api",
    file: "MovieAPI.js",
  },
  {
    num: "06",
    category: "Fullstack",
    title: "Bookstore MERN Stack",
    description:
      "Complete MERN stack eCommerce application for bookstores allowing users to browse, purchase, and manage books.",
    stack: [{ name: "React.js" }, { name: "Node.js" }, { name: "MongoDB" }, { name: "Express" }],
    image: "/react2.png",
    live: "https://bookstore-mern-stack-mu.vercel.app",
    github: "https://github.com/Divyadharshana5/BOOKSTORE-MERN-STACK",
    file: "BookStore.jsx",
  },
  {
    num: "07",
    category: "Frontend",
    title: "Ice Cream Parlour",
    description:
      "Delightful and interactive website for an ice cream parlour featuring vibrant designs, smooth animations, and responsive layouts.",
    stack: [{ name: "HTML5" }, { name: "CSS3" }, { name: "JavaScript" }],
    image: "/react1.png",
    live: "https://ice-cream-parlour-website-six.vercel.app",
    github: "https://github.com/Divyadharshana5/Ice_cream-parlour-website",
    file: "IceCream.js",
  },
  {
    num: "08",
    category: "Fullstack",
    title: "AgriVerity",
    description:
      "Agricultural solution designed to ensure product verity, transparency, and traceability from farm to table.",
    stack: [{ name: "TypeScript" }, { name: "React.js" }, { name: "Node.js" }],
    image: "/react2.png",
    live: "",
    github: "https://github.com/Divyadharshana5/AgriVerity",
    file: "AgriVerity.tsx",
  },
];

export default function WorkPage() {
  const [activeProject, setActiveProject] = useState(projects[0]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 0.15, duration: 0.4 } }}
      className="min-h-[80vh] flex flex-col justify-center py-12 xl:px-20 px-5"
    >
      <div className="w-full">
        <div className="mb-8">
          <p className="font-mono text-sm tracking-wide text-accent uppercase mb-2">
            // Featured Work
          </p>
          <h2 className="text-4xl xl:text-5xl font-bold text-white tracking-tight">
            Products, not just <span className="grad-text">code</span>
          </h2>
        </div>

        {/* Mobile Project Selector */}
        <div className="flex md:hidden gap-2 overflow-x-auto pb-3 mb-4">
          {projects.map((proj) => (
            <button
              key={proj.num}
              onClick={() => setActiveProject(proj)}
              className={`shrink-0 px-3 py-1.5 rounded-full font-mono text-xs border transition-all ${
                activeProject.num === proj.num
                  ? "bg-accent text-black border-accent font-semibold"
                  : "bg-white/[0.03] text-zinc-400 border-white/10"
              }`}
            >
              {proj.title}
            </button>
          ))}
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#08080c] shadow-2xl flex flex-col min-h-[620px] xl:h-[680px]">
          {/* IDE Header */}
          <div className="flex h-10 items-center justify-between border-b border-white/10 bg-[#030305] px-4 select-none">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
              <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
              <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
            </div>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest hidden sm:block">
              IDE — Project Workspace
            </span>
            <div className="w-12 hidden sm:block" />
          </div>

          <div className="flex flex-1 overflow-hidden">
            {/* Sidebar Explorer */}
            <div className="w-64 border-r border-white/10 bg-[#030305] overflow-y-auto hidden md:block">
              <div className="p-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500 font-bold border-b border-white/10">
                Explorer
              </div>
              <div className="p-2 space-y-1">
                <div className="flex items-center gap-1.5 py-1 px-2 font-mono text-xs text-zinc-400">
                  📂 Projects
                </div>
                <div className="pl-5 space-y-0.5 border-l border-white/10 ml-3.5">
                  {projects.map((proj) => (
                    <button
                      key={proj.num}
                      onClick={() => setActiveProject(proj)}
                      className={`w-full flex items-center py-1.5 px-2 font-mono text-xs text-left rounded-md transition-all ${
                        activeProject.num === proj.num
                          ? "bg-accent/15 text-white shadow-[0_0_10px_-2px_rgba(0,255,153,0.2)]"
                          : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
                      }`}
                    >
                      <span className="text-accent-cyan text-[9px] font-bold border border-accent-cyan/20 px-1 rounded bg-accent-cyan/5 mr-2 shrink-0">
                        {proj.file.split(".").pop().toUpperCase()}
                      </span>
                      <span className="truncate">{proj.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Editor Area */}
            <div className="flex-1 flex flex-col overflow-hidden bg-[#0a0a0f]">
              {/* Editor Tabs */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#030305] px-4 py-2">
                <div className="flex items-center gap-2">
                  <span className="text-accent-cyan text-[9px] font-bold border border-accent-cyan/20 px-1 rounded bg-accent-cyan/5 shrink-0">
                    {activeProject.file.split(".").pop().toUpperCase()}
                  </span>
                  <span className="font-mono text-xs text-white">{activeProject.file}</span>
                </div>
                <div className="flex gap-2">
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.02] px-2.5 py-1.5 text-xs font-mono text-zinc-300 hover:border-accent hover:text-accent transition-colors"
                    title="GitHub Repository"
                  >
                    <BsGithub />
                    <span className="hidden sm:inline">Repo</span>
                  </a>
                  {activeProject.live && (
                    <a
                      href={activeProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 rounded-lg border border-accent/30 bg-accent/10 px-2.5 py-1.5 text-xs font-mono text-accent hover:bg-accent hover:text-black transition-colors"
                      title="Live Deployment"
                    >
                      <span>Live</span>
                      <BsArrowUpRight />
                    </a>
                  )}
                </div>
              </div>

              {/* Editor Content */}
              <div className="flex-1 overflow-y-auto p-4 md:p-6 font-mono text-xs leading-relaxed text-zinc-400 flex flex-col md:flex-row gap-6">
                {/* Code Representation */}
                <div className="flex-1 space-y-1">
                  <div className="flex">
                    <span className="w-8 select-none text-zinc-600 text-right pr-4">1</span>
                    <span className="text-zinc-500">{"//"} Project: {activeProject.title}</span>
                  </div>
                  <div className="flex">
                    <span className="w-8 select-none text-zinc-600 text-right pr-4">2</span>
                    <span>
                      <span className="text-accent-violet">import</span> {"{ "}
                      <span className="text-white">
                        {activeProject.stack.map((s) => s.name).join(", ")}
                      </span>
                      {" }"} <span className="text-accent-violet">from</span>{" "}
                      <span className="text-accent-cyan">&apos;@stack&apos;</span>;
                    </span>
                  </div>
                  <div className="flex">
                    <span className="w-8 select-none text-zinc-600 text-right pr-4">3</span>
                  </div>
                  <div className="flex">
                    <span className="w-8 select-none text-zinc-600 text-right pr-4">4</span>
                    <span>
                      <span className="text-accent-violet">export const</span>{" "}
                      <span className="text-accent-cyan">projectDetails</span> = {"{"}
                    </span>
                  </div>
                  <div className="flex">
                    <span className="w-8 select-none text-zinc-600 text-right pr-4">5</span>
                    <span>
                      {"  "}
                      <span className="text-zinc-300">category</span>:{" "}
                      <span className="text-accent-cyan">&quot;{activeProject.category}&quot;</span>,
                    </span>
                  </div>
                  <div className="flex">
                    <span className="w-8 select-none text-zinc-600 text-right pr-4">6</span>
                    <span className="whitespace-pre-wrap">
                      {"  "}
                      <span className="text-zinc-300">description</span>:{" "}
                      <span className="text-[#a5d6ff]">&quot;{activeProject.description}&quot;</span>
                    </span>
                  </div>
                  <div className="flex">
                    <span className="w-8 select-none text-zinc-600 text-right pr-4">7</span>
                    <span>{"};"}</span>
                  </div>

                  {/* Stack Badges */}
                  <div className="pt-6 flex flex-wrap gap-2">
                    {activeProject.stack.map((item) => (
                      <span
                        key={item.name}
                        className="px-2.5 py-1 rounded bg-white/[0.04] border border-white/10 text-[11px] text-accent"
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Visual Preview */}
                <div className="w-full md:w-1/2 flex-shrink-0">
                  <div className="relative w-full h-[250px] md:h-full min-h-[300px] rounded-lg overflow-hidden border border-white/10 group">
                    <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                    <Image
                      src={activeProject.image}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      loading="eager"
                      className="object-cover"
                      alt={activeProject.title}
                    />
                  </div>
                </div>
              </div>

              {/* Terminal Footer */}
              <div className="h-8 border-t border-white/10 bg-[#030305] px-3 font-mono text-[10px] text-zinc-500 flex items-center justify-between select-none">
                <div className="flex gap-4">
                  <span className="text-accent">git: main</span>
                  <span>0 errors, 0 warnings</span>
                </div>
                <div className="hidden sm:flex gap-4">
                  <span>UTF-8</span>
                  <span>{activeProject.category}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
