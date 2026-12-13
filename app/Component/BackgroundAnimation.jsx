"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const BackgroundAnimation = () => {
  const [mounted, setMounted] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 25 });

  useEffect(() => {
    setMounted(true);
    const handleMove = (e) => {
      setPos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0a0b10]"
    >
      {/* Subtle Architectural Dot/Grid Mesh */}
      <div
        className="absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_85%_65%_at_50%_25%,#000_55%,transparent_100%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(16, 185, 129, 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(16, 185, 129, 0.09) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Ambient Atmospheric Glow 1 - Top Emerald */}
      <motion.div
        animate={{
          x: [0, 45, -30, 0],
          y: [0, -25, 30, 0],
          scale: [1, 1.12, 0.95, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-36 -left-24 w-[520px] h-[520px] rounded-full bg-emerald-500/15 blur-[120px]"
      />

      {/* Ambient Atmospheric Glow 2 - Right Cyan/Teal */}
      <motion.div
        animate={{
          x: [0, -40, 35, 0],
          y: [0, 40, -25, 0],
          scale: [0.95, 1.1, 1, 0.95],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -right-24 w-[500px] h-[500px] rounded-full bg-cyan-500/12 blur-[120px]"
      />

      {/* Ambient Atmospheric Glow 3 - Bottom Indigo */}
      <motion.div
        animate={{
          x: [0, 35, -35, 0],
          y: [0, -30, 30, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-36 left-1/3 w-[560px] h-[560px] rounded-full bg-indigo-500/12 blur-[130px]"
      />

      {/* Interactive Cursor Spotlight (client-only after mount to avoid hydration mismatch) */}
      {mounted && (
        <div
          className="hidden md:block absolute inset-0"
          style={{
            background: `radial-gradient(600px circle at ${pos.x}% ${pos.y}%, rgba(16, 185, 129, 0.075), transparent 75%)`,
          }}
        />
      )}
    </div>
  );
};

export default BackgroundAnimation;
