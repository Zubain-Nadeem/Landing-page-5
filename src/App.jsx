import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Programs from "./components/Programs";
import Features from "./components/Features";
import Instructors from "./components/Instructors";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-white text-gray-900 antialiased">
      <Navbar />
      <main>
        <Hero />
        <Programs />
        <Features />
        <Instructors />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
