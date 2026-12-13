"use client";

import { BsArrowDownRight } from "react-icons/bs";
import Link from "next/link";
import { motion } from "framer-motion";

const service = [
  {
    num: "01",
    title: "Full-Stack Web Application Development",
    description:
      "Design and build responsive, scalable web applications using React.js or Next.js on the frontend, paired with PHP/Laravel or Node.js/Express on the backend and SQL/MongoDB databases.",
    href: "/Work",
  },
  {
    num: "02",
    title: "Enterprise Backend & REST APIs",
    description:
      "Architect robust backend services and RESTful APIs using Java, Spring Boot, Laravel, and Express.js with clean CRUD workflows, database modeling, and Postman-verified endpoints.",
    href: "/Work",
  },
  {
    num: "03",
    title: "Modern Frontend & UI Engineering",
    description:
      "Craft pixel-accurate, accessible, and animated interfaces using React.js, Tailwind CSS, and Framer Motion—delivering fast, responsive experiences across desktop and mobile.",
    href: "/Work",
  },
  {
    num: "04",
    title: "Deployment, Hosting & Performance",
    description:
      "Deploy and manage production websites and APIs on Vercel, Render, Hostinger, and Plesk with Git/GitHub version control, optimized builds, and reliable uptime.",
    href: "/Contact",
  },
];

const Service = () => {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-cyan/5 rounded-full blur-[120px] -z-10" />
      <div className="container mx-auto px-5 xl:px-20 z-10">
        <div className="mb-12">
          <p className="font-mono text-sm tracking-wide text-accent uppercase mb-2">
            // Services
          </p>
          <h2 className="text-4xl xl:text-5xl font-bold text-white tracking-tight">
            Engineering <span className="grad-text">end-to-end</span> solutions
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { delay: 0.15, duration: 0.4, ease: "easeIn" },
          }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {service.map((item, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              viewport={{ once: true }}
              key={index}
              className="flex-1 flex flex-col justify-between gap-6 group bg-white/[0.02] border border-white/10 hover:border-accent/30 rounded-2xl p-8 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,255,153,0.1)] relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-accent to-accent-cyan opacity-0 group-hover:opacity-100 transition-all duration-500" />

              <div className="w-full flex justify-between items-center">
                <div className="text-5xl font-extrabold text-outline text-transparent group-hover:grad-text transition-all duration-500 font-mono">
                  {item.num}
                </div>
                <Link
                  href={item.href || "/Contact"}
                  className="w-12 h-12 rounded-full bg-white/5 border border-white/10 group-hover:border-accent group-hover:bg-accent/10 transition-all duration-500 flex justify-center items-center hover:-rotate-45"
                >
                  <BsArrowDownRight className="text-white group-hover:text-accent text-xl transition-all" />
                </Link>
              </div>
              <div>
                <h3 className="text-2xl font-bold leading-tight text-white mb-3 group-hover:text-accent transition-all duration-500">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Service;
