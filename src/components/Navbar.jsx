import React from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed w-full z-50"
    >
      <div className="backdrop-blur bg-white/70 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-indigo-500 to-pink-400 flex items-center justify-center text-white font-bold shadow">
              E
            </div>
            <span className="text-lg font-semibold font-serif">Eduverse</span>
          </div>

          <div className="hidden md:flex gap-8 text-sm text-gray-700">
            <a href="#programs" className="hover:text-gray-900">Programs</a>
            <a href="#features" className="hover:text-gray-900">Why Eduverse</a>
            <a href="#instructors" className="hover:text-gray-900">Instructors</a>
            <a href="#contact" className="hover:text-gray-900">Contact</a>
          </div>

          <button className="px-5 py-2 rounded-full bg-indigo-600 text-white text-sm shadow hover:bg-indigo-700 transition">
            Get Started
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
