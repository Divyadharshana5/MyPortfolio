"use client";

import { motion } from "framer-motion";

const TRANSITION_META = {
  "/": { label: "> init ~/home", accent: "#00ff99" },
  "/Services": { label: "01 // services.exe", accent: "#22d3ee" },
  "/Resume": { label: "cat ./resume.json", accent: "#00ff99" },
  "/Work": { label: "git checkout ./work", accent: "#7c7cf8" },
  "/Contact": { label: "ssh connect@divya", accent: "#00ff99" },
};

const StatusPill = ({ label, color }) => (
  <motion.div
    initial={{ opacity: 1, y: 0, scale: 1 }}
    animate={{ opacity: 0, y: -16, scale: 0.94 }}
    transition={{ duration: 0.4, ease: "easeOut", delay: 0.16 }}
    style={{
      borderColor: `${color}66`,
      boxShadow: `0 0 28px ${color}40`,
      color,
    }}
    className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[60] pointer-events-none flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#0d0d12]/95 border font-mono text-xs tracking-wider whitespace-nowrap"
  >
    <span
      className="w-2 h-2 rounded-full animate-ping"
      style={{ backgroundColor: color }}
    />
    <span>{label}</span>
  </motion.div>
);

const HomeBootTransition = () => (
  <>
    <motion.div
      initial={{ scaleY: 1, originY: 0 }}
      animate={{ scaleY: 0, originY: 0 }}
      exit={{ scaleY: 1, originY: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 bg-[#0b0b10] z-50 pointer-events-none"
    />
    <motion.div
      initial={{ top: "100%", opacity: 1 }}
      animate={{ top: "-5%", opacity: 0 }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 h-[3px] bg-accent shadow-[0_0_25px_#00ff99,0_0_50px_#00ff99] z-[55] pointer-events-none"
    />
  </>
);

const ServicesSplitTransition = () => (
  <>
    <motion.div
      initial={{ x: "0%" }}
      animate={{ x: "-105%" }}
      exit={{ x: "0%" }}
      transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-y-0 left-0 w-1/2 bg-[#0d0d14] border-r border-accent-cyan/50 shadow-[10px_0_30px_rgba(34,211,238,0.2)] z-50 pointer-events-none"
    />
    <motion.div
      initial={{ x: "0%" }}
      animate={{ x: "105%" }}
      exit={{ x: "0%" }}
      transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-y-0 right-0 w-1/2 bg-[#0d0d14] border-l border-accent-cyan/50 shadow-[-10px_0_30px_rgba(34,211,238,0.2)] z-50 pointer-events-none"
    />
  </>
);

const ResumeStairTransition = () => {
  const totalSteps = 6;
  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex">
      {Array.from({ length: totalSteps }).map((_, index) => {
        const reverseIndex = totalSteps - index - 1;
        return (
          <motion.div
            key={index}
            initial={{ top: "0%" }}
            animate={{ top: "100%" }}
            exit={{ top: ["100%", "0%"] }}
            transition={{
              duration: 0.4,
              ease: "easeInOut",
              delay: reverseIndex * 0.045,
            }}
            className="h-full w-full bg-[#101018] relative border-t-2 border-accent/60 shadow-[0_-4px_20px_rgba(0,255,153,0.18)]"
          />
        );
      })}
    </div>
  );
};

const WorkCurtainTransition = () => (
  <>
    <motion.div
      initial={{ y: "0%" }}
      animate={{ y: "-105%" }}
      exit={{ y: "0%" }}
      transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
      className="fixed top-0 left-0 right-0 h-1/2 bg-[#0c0c14] border-b border-accent-violet/60 shadow-[0_8px_35px_rgba(124,124,248,0.28)] z-50 pointer-events-none"
    />
    <motion.div
      initial={{ y: "0%" }}
      animate={{ y: "105%" }}
      exit={{ y: "0%" }}
      transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
      className="fixed bottom-0 left-0 right-0 h-1/2 bg-[#0c0c14] border-t border-accent-violet/60 shadow-[0_-8px_35px_rgba(124,124,248,0.28)] z-50 pointer-events-none"
    />
  </>
);

const ContactPulseTransition = () => (
  <>
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      exit={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="fixed inset-0 bg-[#08080e]/95 backdrop-blur-md z-40 pointer-events-none"
    />
    {[0, 0.08].map((delay, idx) => (
      <motion.div
        key={idx}
        initial={{ scale: 0.15, opacity: 0.9 }}
        animate={{ scale: 3.2, opacity: 0 }}
        transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border-2 border-accent/70 shadow-[0_0_40px_rgba(0,255,153,0.35)] z-50 pointer-events-none"
      />
    ))}
  </>
);

const StairTransitionEffect = ({ pathname = "/" }) => {
  const meta = TRANSITION_META[pathname] || {
    label: `> cd ${pathname}`,
    accent: "#00ff99",
  };

  const renderTransition = () => {
    switch (pathname) {
      case "/":
        return <HomeBootTransition />;
      case "/Services":
        return <ServicesSplitTransition />;
      case "/Resume":
        return <ResumeStairTransition />;
      case "/Work":
        return <WorkCurtainTransition />;
      case "/Contact":
        return <ContactPulseTransition />;
      default:
        return <HomeBootTransition />;
    }
  };

  return (
    <>
      {renderTransition()}
      <StatusPill label={meta.label} color={meta.accent} />
    </>
  );
};

export default StairTransitionEffect;
