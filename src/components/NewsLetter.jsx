import React from "react";
import { motion } from "framer-motion";

export default function Newsletter() {
  return (
    <section className="py-16 bg-linear-to-r from-indigo-600 to-pink-500 text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h3
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl font-semibold mb-3"
        >
          Subscribe to Eduverse Updates
        </motion.h3>
        <p className="text-white/80 mb-6">
          Get new courses, creative tips, and learning insights straight to your inbox.
        </p>

        <motion.form
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-3 rounded-full text-gray-900 border border-transparent focus:outline-none focus:ring-2 focus:ring-pink-400 w-full sm:w-auto sm:flex-1"
          />
          <button className="px-6 py-3 rounded-full bg-white text-indigo-700 font-semibold hover:bg-indigo-50 transition">
            Subscribe
          </button>
        </motion.form>
      </div>
    </section>
  );
}
