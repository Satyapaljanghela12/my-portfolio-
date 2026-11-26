"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Original dotted grid background */}
      <div
        className="absolute inset-0 pointer-events-none z-0 dark:opacity-40"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.08) 2px, transparent 2px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(circle at center, black 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 30%, transparent 80%)",
        }}
      />

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center">

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-foreground mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Satyapal Janghela
        </motion.h1>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 md:gap-4 text-lg md:text-2xl font-semibold text-foreground/80 mb-6 tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span className="hover:text-foreground transition-colors cursor-default">Full Stack Developer</span>
          <motion.span
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-gray-medium/60 text-sm hidden md:inline"
          >
            ●
          </motion.span>
          <span className="hover:text-foreground transition-colors cursor-default block w-full md:w-auto mt-1 md:mt-0">Scalable Web Apps</span>
          <motion.span
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="text-gray-medium/60 text-sm hidden md:inline"
          >
            ●
          </motion.span>
          <span className="hover:text-foreground transition-colors cursor-default block w-full md:w-auto mt-1 md:mt-0">AI Automation</span>
        </motion.div>

        <motion.p
          className="max-w-2xl text-lg text-foreground/60 mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          I craft fast, scalable, and responsive functional experiences with modern web technologies.
          Bridging the gap between engineering and elegant design.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <a
            href="#projects"
            className="group flex items-center justify-center gap-2 px-8 py-4 bg-foreground text-background font-medium rounded-full hover:bg-black dark:hover:bg-white dark:hover:text-black hover:scale-105 hover:shadow-xl hover:shadow-black/20 dark:hover:shadow-white/20 transition-all duration-300 w-full sm:w-auto"
          >
            View Projects
            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
          </a>

          <a
            href="/satyapal_janghela_resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-gray-medium text-foreground font-medium rounded-full hover:border-foreground hover:scale-105 transition-all duration-300 w-full sm:w-auto"
          >
            My Resume
          </a>
        </motion.div>

        {/* Subtle scroll cue */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <motion.div
            className="w-px h-12 mx-auto bg-gradient-to-b from-foreground/30 to-transparent"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

      </div>
    </section>
  );
}
