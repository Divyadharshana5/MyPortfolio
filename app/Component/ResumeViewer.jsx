"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiDownload, FiExternalLink, FiFileText, FiX } from "react-icons/fi";

export const ResumeViewerFrame = ({ heightClass = "h-[72vh]" }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fallback in case browser PDF plugin doesn't fire iframe onLoad consistently
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = "/Resume_2026.pdf";
    a.setAttribute("download", "Divyadharshana_Resume_2026.pdf");
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="card-surface overflow-hidden flex flex-col">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-white/10 bg-[#0d0f17]">
        <div className="flex items-center gap-2.5 text-xs font-mono text-zinc-300">
          <FiFileText className="w-4 h-4 text-emerald-400" />
          <span>Resume_2026.pdf</span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 text-[10px]">
            2026 Edition
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="/Resume_2026.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-xs font-medium text-zinc-200 hover:border-white/30 transition-colors"
          >
            <span>Open Tab</span>
            <FiExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-400 text-zinc-950 hover:bg-emerald-300 text-xs font-semibold transition-colors"
          >
            <FiDownload className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* On-Screen PDF Loader + Iframe */}
      <div className={`relative w-full ${heightClass} bg-[#090a0f]`}>
        {loading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#0a0b10]/95 backdrop-blur-sm">
            <div className="w-9 h-9 rounded-full border-2 border-emerald-400/25 border-t-emerald-400 animate-spin" />
            <p className="font-mono text-xs text-emerald-300 tracking-wider">
              Loading Resume_2026.pdf...
            </p>
          </div>
        )}
        <iframe
          src="/Resume_2026.pdf#view=FitH"
          title="Divyadharshana P Resume 2026"
          onLoad={() => setLoading(false)}
          className="w-full h-full border-0"
        />
      </div>
    </div>
  );
};

export const ResumeModal = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl relative"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close resume viewer"
          className="absolute -top-11 right-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-zinc-200 hover:bg-white/20 transition-colors"
        >
          <span>Close</span>
          <FiX className="w-4 h-4" />
        </button>
        <ResumeViewerFrame heightClass="h-[78vh]" />
      </motion.div>
    </div>
  );
};
