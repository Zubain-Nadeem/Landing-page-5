import React from "react";
import { motion } from "framer-motion";

const instructors = [
  { name: "Ava Martinez", field: "Creative Design", img: "https://randomuser.me/api/portraits/women/65.jpg" },
  { name: "Ethan Brown", field: "Software Development", img: "https://randomuser.me/api/portraits/men/33.jpg" },
  { name: "Lara Kim", field: "Art & Culture", img: "https://randomuser.me/api/portraits/women/68.jpg" },
  { name: "David Clark", field: "Business Strategy", img: "https://randomuser.me/api/portraits/men/42.jpg" },
];

export default function Instructors() {
  return (
    <section id="instructors" className="py-16">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-semibold font-serif mb-4">Meet Our Instructors</h2>
        <p className="text-gray-600 mb-12">Professionals who inspire creativity and innovation.</p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {instructors.map((inst, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.12 }}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow hover:shadow-lg"
            >
              <img
                src={inst.img}
                alt={inst.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover shadow-md"
              />
              <h3 className="font-semibold text-gray-900">{inst.name}</h3>
              <p className="text-sm text-indigo-600">{inst.field}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
