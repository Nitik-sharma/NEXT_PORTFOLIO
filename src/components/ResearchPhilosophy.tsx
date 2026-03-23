"use client";

import { motion } from "framer-motion";

export default function ResearchPhilosophy() {
  return (
    <motion.section
      className="py-20 px-6 bg-white text-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl md:text-4xl font-serif mb-6 text-gray-700">
        Research Philosophy
      </h2>

      <p className="max-w-3xl mx-auto text-gray-700 leading-relaxed text-lg">
        My work focuses on combining strong theoretical foundations with
        practical computational approaches. I believe in solving complex
        problems through structured thinking, scalable systems, and modern web
        technologies.
      </p>

      <p className="mt-4 max-w-3xl mx-auto text-gray-600">
        I aim to bridge the gap between mathematics and real-world applications
        by building systems that are both efficient and meaningful.
      </p>
    </motion.section>
  );
}
