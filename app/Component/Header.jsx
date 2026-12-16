"use client";
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
const sections = [
  "About",
  "Projects",
  "Experience",
  "Skills",
  "Education",
  "Contact",
];
export default function Header() {
  const [open, toggle] = useState(false),
    [active, set] = useState("");
  useEffect(() => {
    function update() {
      const current = sections.filter(
        (name) =>
          document.getElementById(name.toLowerCase())?.getBoundingClientRect()
            .top <
          innerHeight * 0.4,
      );
      set(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 5
          ? "Contact"
          : current.at(-1),
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <div className="wrap bar">
        <a
          href="/#about"
          aria-label="Divyadharshana home"
          className="brand"
          onClick={() => toggle(false)}
        >
          D<i>D</i>
          <b>.</b>
        </a>
        <nav className={open ? "expanded" : ""}>
          {sections.map((name) => (
            <a
              key={name}
              href={"/#" + name.toLowerCase()}
              aria-current={active === name ? "location" : undefined}
              onClick={() => toggle(false)}
            >
              {name}
            </a>
          ))}
        </nav>
        <a
          className="pill resume"
          href="/Resume_2026.pdf"
          target="_blank"
          rel="noopener"
          onClick={() => toggle(false)}
        >
          Résumé <ArrowUpRight size={17} />
        </a>
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
