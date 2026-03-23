"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type Highlight = {
  title: string;
  desc: string;
};

export default function Highlights() {
  const [data, setData] = useState<Highlight[]>([]);

  useEffect(() => {
    fetch("/api/highlights")
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);

  return (
    <section className="py-20 px-6 bg-[#fdf6e3]">
      <h2 className="text-3xl md:text-4xl font-serif text-center mb-10 text-gray-800">
        Highlights
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto text-gray-800">
        {data.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-600">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
