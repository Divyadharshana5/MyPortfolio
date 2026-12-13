"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Nav from "./Nav";
import MobileNav from "./MobileNav";

const Header = () => {
  const pathname = usePathname();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = null;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  return (
    <header className="relative py-3.5 text-zinc-100 border-b border-white/10 bg-[#0a0b10]/85 backdrop-blur-xl sticky top-0 z-40">
      <div className="container mx-auto px-5 xl:px-20 flex justify-between items-center">
        <Link href="/#about" className="group flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#10b981] group-hover:scale-125 transition-transform" />
          <span className="text-base xl:text-lg font-semibold tracking-tight text-zinc-100 group-hover:text-white transition-colors">
            Divyadharshana<span className="text-emerald-400 font-normal">.dev</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-5">
          <Nav />
          <Link
            href="/#contact"
            className="rounded-full px-4 py-1.5 text-[13px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-400 hover:text-zinc-950 transition-all"
          >
            Get in touch
          </Link>
        </div>

        <div className="lg:hidden">
          <MobileNav />
        </div>
      </div>

      {/* Scroll Progress Loader along bottom edge of Header */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-white/5 overflow-hidden"
      >
        <div
          className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400 shadow-[0_0_12px_rgba(16,185,129,0.65)] transition-[width] duration-75 ease-out"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>
    </header>
  );
};

export default Header;
