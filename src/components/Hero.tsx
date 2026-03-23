"use client";

import { motion } from "framer-motion";
import "katex/dist/katex.min.css";
import { BlockMath } from "react-katex";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-[#fdf6e3] text-gray-600">
      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-bold font-serif mb-4"
      >
        Nitik Sharma
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-lg md:text-xl text-gray-700 mb-6"
      >
        Researcher • Full Stack Developer • Problem Solver
      </motion.p>

      {/* Equation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-white shadow-lg p-4 rounded-xl"
      >
        <BlockMath math="\int_0^\infty e^{-x} dx = 1" />
      </motion.div>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="mt-6 max-w-2xl text-gray-600 leading-relaxed"
      >
        I build scalable web applications and explore mathematical models to
        solve real-world problems through computation and modern technologies.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="mt-8 flex gap-4"
      >
        <a
          href="/cv.pdf"
          className="px-6 py-3 bg-[#800020] text-white rounded-lg hover:opacity-90 transition"
        >
          View CV
        </a>

        <a
          href="/contact"
          className="px-6 py-3 border border-gray-400 rounded-lg hover:bg-gray-100 transition"
        >
          Contact Me
        </a>
      </motion.div>
    </section>
  );
}
