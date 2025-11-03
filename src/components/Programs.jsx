import React from "react";
import { motion } from "framer-motion";

const programs = [
  { title: "Creative Design", desc: "UI/UX, graphic design, and visual storytelling." },
  { title: "Technology", desc: "Full-stack development and AI-powered solutions." },
  { title: "Business Strategy", desc: "Leadership, entrepreneurship, and innovation." },
  { title: "Art & Culture", desc: "Digital art, photography, and human expression." },
];

export default function Programs() {
  return (
    <section id="programs" className="py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-semibold font-serif mb-4">Programs We Offer</h2>
        <p className="text-gray-600 mb-12">Curated courses built for the modern professional.</p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg p-6"
            >
              <h3 className="text-lg font-semibold text-indigo-700 mb-2">{p.title}</h3>
              <p className="text-sm text-gray-600">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
