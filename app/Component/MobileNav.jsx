"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "./ul/sheet";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

const links = [
  { name: "About", id: "about", href: "/#about", isPage: false },
  { name: "Experience", id: "experience", href: "/#experience", isPage: false },
  { name: "Projects", id: "projects", href: "/#projects", isPage: false },
  { name: "Skills", id: "skills", href: "/#skills", isPage: false },
  { name: "Education", id: "education", href: "/#education", isPage: false },
  { name: "Contact", id: "contact", href: "/#contact", isPage: false },
  { name: "Resume (PDF)", id: "resume-page", href: "/Resume", isPage: true },
];

const MobileNav = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const handleLinkClick = (e, link) => {
    setOpen(false);
    if (!link.isPage && pathname === "/") {
      e.preventDefault();
      setTimeout(() => {
        document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="flex justify-center items-center p-2 rounded-lg border border-white/10 bg-white/5 text-zinc-200">
        <Menu className="w-5 h-5" />
      </SheetTrigger>
      <SheetContent className="flex flex-col bg-[#0a0b10] border-l border-white/10">
        <div className="mt-16 mb-12 text-center">
          <Link href="/#about" onClick={() => setOpen(false)}>
            <span className="text-2xl font-semibold text-zinc-100">
              Divyadharshana<span className="text-emerald-400 font-normal">.dev</span>
            </span>
          </Link>
        </div>
        <nav className="flex flex-col justify-center items-center gap-6">
          {links.map((link) => (
            <Link
              href={link.href}
              key={link.id}
              onClick={(e) => handleLinkClick(e, link)}
              className="text-lg font-medium text-zinc-300 hover:text-emerald-400 transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
