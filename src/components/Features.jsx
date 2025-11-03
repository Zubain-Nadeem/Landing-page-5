import React from "react";
import { motion } from "framer-motion";
import { BookOpen, Palette, Users, Rocket } from "lucide-react";

const features = [
  { icon: BookOpen, title: "Expert-Led Courses", desc: "Learn from industry leaders shaping the future." },
  { icon: Palette, title: "Artistic Learning", desc: "Every lesson is crafted to engage your creativity." },
  { icon: Users, title: "Global Community", desc: "Connect with professionals worldwide." },
  { icon: Rocket, title: "Career Growth", desc: "Skills that translate into real-world impact." },
];

export default function Features() {
  return (
    <section id="features" className="py-16 bg-linear-to-br from-indigo-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-semibold font-serif mb-4">Why Eduverse?</h2>
        <p className="text-gray-600 mb-12">Designed for professionals who learn with purpose and imagination.</p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md"
            >
              <f.icon className="w-10 h-10 text-indigo-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-600">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
