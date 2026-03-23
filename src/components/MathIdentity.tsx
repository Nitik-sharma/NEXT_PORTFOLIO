"use client";

import { motion } from "framer-motion";

export default function MathIdentity() {
  return (
    <motion.section
      className="py-20 px-6 text-center bg-white text-gray-800"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl md:text-4xl font-serif mb-8">
        Mathematical Identity
      </h2>

      <div className="max-w-3xl mx-auto text-gray-700 space-y-3">
        <p>
          <strong>Primary Area:</strong> Computational Mathematics
        </p>
        <p>
          <strong>Secondary Area:</strong> Full Stack Development
        </p>
        <p>
          <strong>Methods:</strong> Analytical Thinking, Algorithm Design
        </p>
        <p>
          <strong>Tools:</strong> JavaScript, React, Next.js, MongoDB
        </p>
      </div>
    </motion.section>
  );
}
