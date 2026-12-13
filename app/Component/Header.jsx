"use client";

import Link from "next/link";
import Nav from "./Nav";
import MobileNav from "./MobileNav";

const Header = () => {
  return (
    <header className="py-3.5 text-zinc-100 border-b border-zinc-800/70 bg-[#09090b]/80 backdrop-blur-xl sticky top-0 z-40">
      <div className="container mx-auto px-5 xl:px-20 flex justify-between items-center">
        <Link href="/#about" className="group flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 group-hover:scale-125 transition-transform" />
          <span className="text-base xl:text-lg font-semibold tracking-tight text-zinc-100 group-hover:text-white transition-colors">
            Divyadharshana<span className="text-zinc-500 font-normal">.dev</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-5">
          <Nav />
          <Link
            href="/#contact"
            className="rounded-full px-4 py-1.5 text-[13px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 hover:bg-emerald-500 hover:text-zinc-950 transition-all"
          >
            Get in touch
          </Link>
        </div>

        <div className="lg:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;
