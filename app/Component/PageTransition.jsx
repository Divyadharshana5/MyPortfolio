"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const ROUTE_VARIANTS = {
  "/": {
    initial: { opacity: 0, scale: 0.96, filter: "blur(6px)" },
    animate: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] },
    },
  },
  "/Services": {
    initial: { opacity: 0, x: -28, skewX: 1.5 },
    animate: {
      opacity: 1,
      x: 0,
      skewX: 0,
      transition: { duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] },
    },
  },
  "/Resume": {
    initial: { opacity: 0, y: 30 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.48, delay: 0.18, ease: [0.22, 1, 0.36, 1] },
    },
  },
  "/Work": {
    initial: { opacity: 0, scale: 1.04, y: 12 },
    animate: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] },
    },
  },
  "/Contact": {
    initial: { opacity: 0, x: 28 },
    animate: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.42, delay: 0.12, ease: [0.22, 1, 0.36, 1] },
    },
  },
};

const PageTransition = ({ children }) => {
  const pathname = usePathname();
  const variant = ROUTE_VARIANTS[pathname] || ROUTE_VARIANTS["/"];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={variant.initial}
        animate={variant.animate}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default PageTransition;
