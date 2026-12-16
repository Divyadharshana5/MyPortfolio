"use client";
import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowUp,
  Plus,
  Trophy,
  Mail,
  Copy,
  Check,
  MapPin,
  Download,
  Phone,
} from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import Bloom from "./Component/Bloom";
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
import { Code2, Server, Terminal, Globe, Layers, Cpu } from "lucide-react";

const experiences = [
  {
    role: "Software Developer",
    company: "Selsons Software Solution (Startup)",
    location: "Kodambakkam, Chennai",
    period: "Sep 2026 – Present",
    summary:
      "I develop PHP and Laravel applications, deploy client websites with Hostinger and Plesk, and work with the team to resolve production issues.",
    stack: ["PHP", "Laravel", "SQL", "Hostinger", "Plesk", "Git"],
  },
  {
    role: "Frontend / Web Development Intern",
    company: "CodeSoft, SystemTron & Oasis Infobyte",
    location: "Remote",
    period: "Jun 2025 – Jul 2025",
    summary:
      "I built responsive React interfaces, connected them to REST APIs and tested layouts across browsers.",
    stack: ["React.js", "Tailwind CSS", "JavaScript", "REST APIs", "GitHub"],
  },
  {
    role: "Mathematics Tutor (CBSE, Grades 9–12)",
    company: "Xcel Academy",
    location: "Avadi, Chennai",
    period: "1.5 Years",
    summary:
      "I taught CBSE students in grades 9–12, breaking down complex problems into steps they could apply independently.",
    stack: ["Analytical Thinking", "Problem Solving", "Communication"],
  },
];

const projects = [
  {
    title: "Saferide Guardian",
    category: "Final Year Project",
    description:
      "For my final-year project, I built a way to follow a trip in real time and raise an alert during an emergency.",
    architecture:
      "The React interface shows trip status while Node.js and Express handle updates and alerts.",
    stack: ["React.js", "Node.js", "Express"],
    github: "https://github.com/Divyadharshana5/Saferide",
    live: "",
  },
  {
    title: "Java CRUD App",
    category: "Full-Stack",
    description:
      "I connected a React interface to a Spring Boot API so users can add, edit, view and delete records in a SQL database.",
    stack: ["React.js", "Spring Boot", "Java", "SQL"],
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
    github: "https://github.com/Divyadharshana5/Travel-website",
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
    github: "https://github.com/Divyadharshana5/Estate_App",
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
    github: "https://github.com/Divyadharshana5/BOOKSTORE-MERN-STACK",
    live: "https://bookstore-mern-stack-mu.vercel.app",
  },
  {
    title: "Ice Cream Parlour",
    category: "Frontend",
    description:
      "I built a responsive ice cream shop website with animated transitions in plain JavaScript.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    live: "https://ice-cream-parlour-website-six.vercel.app",
    github: "https://github.com/Divyadharshana5/Ice_cream-parlour-website",
  },
  {
    title: "AgriVerity",
    category: "Full-Stack",
    description:
      "A farm-to-table traceability project that helps people follow the origins of agricultural products.",
    stack: ["TypeScript", "React.js", "Node.js"],
    github: "https://github.com/Divyadharshana5/AgriVerity",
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
  {
    icon: <FaHtml5 />,
    name: "HTML5",
    category: "languages",
    note: "Semantic markup",
  },
  {
    icon: <FaCss3 />,
    name: "CSS3",
    category: "languages",
    note: "Responsive layouts",
  },
  {
    icon: <FaJs />,
    name: "JavaScript",
    category: "languages",
    note: "ES6+ & async",
  },
  {
    icon: <FaJava />,
    name: "Java",
    category: "languages",
    note: "OOP & backend",
  },
  {
    icon: <FaPhp />,
    name: "PHP",
    category: "languages",
    note: "Server-side web",
  },
  {
    icon: <FaReact />,
    name: "React.js",
    category: "frameworks",
    note: "Component UI",
  },
  {
    icon: <FaLaravel />,
    name: "Laravel",
    category: "frameworks",
    note: "MVC web apps",
  },
  {
    icon: <SiSpringboot />,
    name: "Spring Boot",
    category: "frameworks",
    note: "Enterprise APIs",
  },
  {
    icon: <SiTailwindcss />,
    name: "Tailwind CSS",
    category: "frameworks",
    note: "Design systems",
  },
  {
    icon: <SiNextdotjs />,
    name: "Next.js",
    category: "frameworks",
    note: "App Router SSR",
  },
  {
    icon: <FaNodeJs />,
    name: "Node.js",
    category: "frameworks",
    note: "Runtime & APIs",
  },
  {
    icon: <SiExpress />,
    name: "Express.js",
    category: "frameworks",
    note: "REST services",
  },
  {
    icon: <SiMysql />,
    name: "SQL",
    category: "databases",
    note: "Relational data",
  },
  {
    icon: <SiMongodb />,
    name: "MongoDB",
    category: "databases",
    note: "Document NoSQL",
  },
  {
    icon: <FaGitAlt />,
    name: "Git",
    category: "tools",
    note: "Version control",
  },
  {
    icon: <FaGithub />,
    name: "GitHub",
    category: "tools",
    note: "Collaboration",
  },
  {
    icon: <Code2 className="w-6 h-6" />,
    name: "VS Code",
    category: "tools",
    note: "Primary editor",
  },
  {
    icon: <SiPostman />,
    name: "Postman",
    category: "tools",
    note: "API testing",
  },
  {
    icon: <Terminal className="w-6 h-6" />,
    name: "Cursor",
    category: "tools",
    note: "AI-assisted IDE",
  },
  {
    icon: <SiVercel />,
    name: "Vercel",
    category: "tools",
    note: "Frontend cloud",
  },
  {
    icon: <Server className="w-6 h-6" />,
    name: "Render",
    category: "tools",
    note: "API hosting",
  },
  {
    icon: <Globe className="w-6 h-6" />,
    name: "Hostinger",
    category: "tools",
    note: "Web hosting",
  },
  {
    icon: <Server className="w-6 h-6" />,
    name: "Plesk",
    category: "tools",
    note: "Server panel",
  },
];

const capabilities = [
  {
    icon: <Layers className="w-5 h-5 service-icon" />,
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
    icon: <Globe className="w-5 h-5 service-icon" />,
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
    detail:
      "Completed comprehensive full-stack training at Novitech R&D Pvt Ltd.",
    tag: "Certification",
  },
  {
    title: "Web & Frontend Internship Certifications",
    detail:
      "CodeSoft (Frontend), SystemTron (Web Development), Oasis Infobyte (Web Development & Designing).",
    tag: "Internships",
  },
];

function Contact() {
  const [status, setFormStatus] = useState("");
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
      if (!data.success) throw Error();
      e.target.reset();
      setFormStatus("Message sent. Thank you!");
    } catch {
      setFormStatus("Couldn’t send your message. Please email me directly.");
    }
  };
  const [copied, copy] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      copy("Copied");
    } catch {
      copy("Select the email address to copy it.");
    }
  }
  return (
    <section id="contact">
      <div className="wrap split">
        <div>
          <small>Contact</small>
          <h2>
            Let’s <i>talk.</i>
          </h2>
          <div className="line">
            <Mail size={18} />
            <a href={"mailto:" + email}>{email}</a>
            <button aria-label="Copy email" onClick={copyEmail}>
              {copied === "Copied" ? <Check size={17} /> : <Copy size={17} />}
            </button>
          </div>
          <span role="status">{copied}</span>
          <a className="line" href="tel:+918489638949">
            <Phone size={18} />
            +91 84896 38949
          </a>
          <p className="line">
            <MapPin size={18} />
            Chennai, Tamil Nadu, India
          </p>
          <Social />
        </div>
        <form onSubmit={handleSubmit}>
          <label>
            Your name
            <input name="firstname" required autoComplete="name" />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <details>
            <summary>Project details (optional)</summary>
            <label>
              Phone
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
            <label>
              Service
              <select name="service">
                <option value="">Choose a service</option>
                {[
                  "Full-Stack Web Development",
                  "Frontend Development",
                  "Backend Development",
                  "Deployment & Hosting",
                  "UI/UX Design",
                  "Logo Design",
                  "GitHub Issues",
                ].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </details>
          <label>
            Message
            <textarea name="message" rows="3" required />
          </label>
          <button disabled={status === "Sending..."} className="pill">
            Send message <ArrowUpRight size={18} />
          </button>
          <span role="status">{status}</span>
        </form>
      </div>
    </section>
  );
}
const email = "divyadharshana3@gmail.com";
function Social() {
  return (
    <div className="social">
      <a href="https://github.com/Divyadharshana5" aria-label="GitHub">
        <FaGithub />
      </a>
      <a href="https://linkedin.com/in/divyadharshana5" aria-label="LinkedIn">
        <FaLinkedinIn />
      </a>
      <a href={"mailto:" + email} aria-label="Email">
        <Mail size={20} />
      </a>
    </div>
  );
}
function Projects() {
  const [chosen, set] = useState(0);
  return (
    <section id="projects" className="wrap block-section">
      <small>01 / Projects</small>
      <h2>
        Selected <i>work.</i>
      </h2>
      {projects.map((p, i) => (
        <article className="project" key={p.title}>
          <button
            aria-expanded={chosen === i}
            onClick={() => set(chosen === i ? -1 : i)}
          >
            <span>0{i + 1}</span>
            <strong>{p.title}</strong>
            <em>{p.category}</em>
            <Plus />
          </button>
          <div className="fold">
            <div>
              <div className="detail">
                <div>
                  <p>{p.description}</p>
                  {p.architecture && <p>{p.architecture}</p>}
                </div>
                <div>
                  <div className="tags">
                    {p.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  <div className="line">
                    <a href={p.github}>
                      <FaGithub /> Source code
                    </a>
                    {p.live && (
                      <a href={p.live}>
                        Live site <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
function Skills() {
  const [category, set] = useState("all");
  return (
    <section id="skills" className="wrap block-section">
      <small>03 / Skills</small>
      <h2>
        My <i>toolkit.</i>
      </h2>
      <div className="filters">
        {skillCategories.map((c) => (
          <button
            key={c.id}
            aria-pressed={category === c.id}
            onClick={() => set(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="tools">
        {skillList
          .filter((s) => category === "all" || category === s.category)
          .map((s) => (
            <div key={s.name} title={s.note}>
              {s.icon}
              {s.name}
            </div>
          ))}
      </div>
      <div className="services" id="services">
        {capabilities.map((c) => (
          <details key={c.title}>
            <summary>
              {c.icon}
              {c.title}
            </summary>
            <p>{c.description}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export default function Page() {
  return (
    <main className="folio">
      <section id="about">
        <div className="wrap hero">
          <div className="intro">
            <small>
              <span className="flower">✳</span>Software Developer
            </small>
            <h1 aria-label="Divyadharshana P">
              Divya
              <br />
              <i>Dharshana</i>
              <b>.</b>
            </h1>
            <p>
              I’m Divyadharshana P, a software developer in Chennai. I build
              React interfaces and deploy Laravel applications at Selsons
              Software Solution.
            </p>
            <div className="actions">
              <a className="pill" href="#projects">
                View projects <ArrowDownRight size={19} />
              </a>
              <a className="pill secondary" href="#contact">
                Let’s talk <ArrowUpRight size={18} />
              </a>
            </div>
            <Social />
          </div>
          <Bloom />
        </div>
      </section>
      <div className="ribbon">
        <div className="wrap">
          <div>
            <Trophy />
            <div>
              <strong>Smart India Hackathon</strong>
              <span>2024 Finalist · IIT Jammu</span>
            </div>
          </div>
          <div>
            <Code2 />
            <div>
              <strong>Software Developer</strong>
              <span>Selsons Software Solution</span>
            </div>
          </div>
          <div>
            <Layers />
            <div>
              <strong>M.E. Computer Science</strong>
              <span>In progress · 2026–2028</span>
            </div>
          </div>
        </div>
      </div>
      <Projects />
      <section id="experience">
        <div className="wrap block-section split">
          <div>
            <small>02 / Experience</small>
            <h2>
              My <i>journey.</i>
            </h2>
            <a className="line" download href="/Resume_2026.pdf">
              <Download size={18} />
              Download résumé
            </a>
          </div>
          <div>
            {experiences.map((e) => (
              <article key={e.company}>
                <small>{e.period}</small>
                <h3>{e.role}</h3>
                <strong>
                  {e.company} · {e.location}
                </strong>
                <p>{e.summary}</p>
                <div className="tags">
                  {e.stack.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Skills />
      <section id="education" className="wrap split block-section">
        <div>
          <small>04 / Education</small>
          <h2>
            Academic <i>path.</i>
          </h2>
          {education.map((e) => (
            <article key={e.degree}>
              <small>{e.period}</small>
              <h3>{e.degree}</h3>
              <p>
                {e.institution} · {e.score}
              </p>
            </article>
          ))}
        </div>
        <div>
          <small>05 / Recognition</small>
          <h2>
            Highlights<i>.</i>
          </h2>
          {achievements.map((a) => (
            <article key={a.title}>
              <small>{a.tag}</small>
              <h3>{a.title}</h3>
              <p>{a.detail}</p>
            </article>
          ))}
          <p>English · Tamil · Malayalam (native)</p>
        </div>
      </section>
      <Contact />
      <footer className="wrap">
        © Divyadharshana P
        <a href="#about">
          Back to top <ArrowUp size={17} />
        </a>
      </footer>
    </main>
  );
}
