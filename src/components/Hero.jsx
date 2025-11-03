import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="pt-28 pb-16 bg-linear-to-br from-indigo-50 via-white to-pink-50">
      <div className="max-w-7xl mx-auto px-6 grid gap-10 lg:grid-cols-2 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <h1 className="text-4xl sm:text-5xl font-serif font-bold leading-tight text-gray-900">
            Learn Beyond <span className="text-indigo-600">Boundaries</span>
          </h1>
          <p className="text-gray-600 max-w-md">
            Eduverse is a platform for professionals who believe education is an art.  
            Learn, grow, and connect through creative, skill-driven learning experiences.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="rounded-full px-6 py-3 bg-indigo-600 text-white font-semibold shadow hover:scale-[1.02] transition">
              Browse Courses
            </button>
            <button className="rounded-full px-6 py-3 border border-gray-200 text-gray-700 hover:bg-gray-50 transition">
              Explore Programs
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative"
        >
          <img
            src="https://img.freepik.com/free-vector/online-certification-illustration_23-2148575636.jpg?semt=ais_hybrid&w=740&q=80"
            alt="learning illustration"
            className="rounded-2xl shadow-2xl object-cover w-full h-96"
          />
          <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
            <div className="text-sm text-gray-700 font-semibold">95K+ learners enrolled</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
