"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const Links = [
  { name: "About", id: "about", href: "/#about", isPage: false },
  { name: "Experience", id: "experience", href: "/#experience", isPage: false },
  { name: "Projects", id: "projects", href: "/#projects", isPage: false },
  { name: "Skills", id: "skills", href: "/#skills", isPage: false },
  { name: "Education", id: "education", href: "/#education", isPage: false },
  { name: "Contact", id: "contact", href: "/#contact", isPage: false },
  { name: "Resume", id: "resume-page", href: "/Resume", isPage: true },
];

const Nav = () => {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = Links.filter((l) => !l.isPage).map((l) => l.id);
    let rafId = null;

    const updateActive = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      // If near bottom of page, highlight Contact
      if (docHeight - scrollBottom < 80) {
        setActiveSection("contact");
        return;
      }

      const offset = 150;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  const handleNavClick = (e, link) => {
    if (!link.isPage && pathname === "/") {
      e.preventDefault();
      const target = document.getElementById(link.id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection(link.id);
      }
    }
  };

  return (
    <nav className="flex items-center gap-1 bg-white/[0.04] border border-white/10 rounded-full px-1.5 py-1 backdrop-blur-md">
      {Links.map((link) => {
        const isActive = link.isPage
          ? pathname === "/Resume"
          : pathname === "/" && activeSection === link.id;

        return (
          <Link
            href={link.href}
            key={link.id}
            onClick={(e) => handleNavClick(e, link)}
            className={`relative px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-200 ${
              isActive
                ? "text-zinc-950 font-semibold"
                : "text-zinc-300 hover:text-emerald-400"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="activeNavPill"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(16,185,129,0.4)] -z-10"
              />
            )}
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
};

export default Nav;
