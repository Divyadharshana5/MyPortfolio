"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import MyImg from "../assets/pic.png";

const Photo = () => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 10, rotateY: x * 10 });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      className="relative mx-auto w-[min(78vw,330px)] select-none"
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Soft ambient aura behind portrait */}
      <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-emerald-500/20 via-cyan-500/15 to-indigo-500/20 blur-2xl opacity-75 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
        }}
        transition={{
          opacity: { duration: 0.5 },
          scale: { duration: 0.5 },
          rotateX: { type: "spring", stiffness: 260, damping: 20 },
          rotateY: { type: "spring", stiffness: 260, damping: 20 },
        }}
        className="relative aspect-[4/4.3] rounded-2xl overflow-hidden border border-white/15 bg-[#12141e] shadow-[0_24px_60px_rgba(0,0,0,0.55),inset_0_1px_0_0_rgba(255,255,255,0.1)]"
      >
        <Image
          src={MyImg}
          priority
          quality={100}
          fill
          sizes="(max-width: 768px) 78vw, 330px"
          alt="Divyadharshana P"
          className="object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0a0b10]/95 via-[#0a0b10]/50 to-transparent" />
        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs font-mono">
          <span className="text-zinc-100 font-medium">Divyadharshana P</span>
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Chennai, IN
          </span>
        </div>
      </motion.div>
    </div>
  );
};

export default Photo;
