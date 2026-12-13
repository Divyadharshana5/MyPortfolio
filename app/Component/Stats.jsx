"use client";

import { useEffect, useState } from "react";
import Countup from "react-countup";

const Stats = () => {
  const [commits, setCommits] = useState(320);

  useEffect(() => {
    const getCommits = async () => {
      try {
        const res = await fetch("/api/total-commits");
        if (!res.ok) return;
        const data = await res.json();
        if (typeof data.totalLastYear === "number" && data.totalLastYear > 0) {
          setCommits(data.totalLastYear);
        }
      } catch {
        // fallback remains
      }
    };
    getCommits();
  }, []);

  const stats = [
    { num: 1, suffix: "+", text: "Years building production web apps" },
    { num: 10, suffix: "+", text: "Full-stack & frontend projects shipped" },
    { num: 18, suffix: "+", text: "Languages, frameworks & cloud tools" },
    { num: commits, suffix: "", text: "GitHub contributions in the last year" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14 pt-10 border-t border-zinc-800/80">
      {stats.map((item, index) => (
        <div
          key={index}
          className="card-surface p-5 flex flex-col gap-1 hover:border-zinc-700 transition-colors"
        >
          <div className="text-3xl xl:text-4xl font-semibold tracking-tight text-zinc-100 font-mono">
            <Countup end={item.num} duration={2.5} enableScrollSpy scrollSpyOnce />
            {item.suffix && <span className="text-emerald-400">{item.suffix}</span>}
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 leading-snug">{item.text}</p>
        </div>
      ))}
    </div>
  );
};

export default Stats;
