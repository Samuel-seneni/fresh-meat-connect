import React from "react";
import { motion } from "framer-motion";

import butchary from "../assets/Butchary.PNG";
import digital from "../assets/Digital.PNG";
import farmers from "../assets/farmers.PNG";
import farmers1 from "../assets/farmers1.PNG";

const About = () => {

  // animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section id="about" className="bg-white py-16 px-6 md:px-20">

      {/* Title */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Fresh Meat Connect
        </h2>

        <p className="text-blue-600 font-medium mt-2">
          Agri-Tech Solution for Kenya’s Meat Value Chain
        </p>

        <p className="text-gray-500 mt-3 max-w-3xl mx-auto">
          “Innovation distinguishes leaders from followers”
        </p>
      </div>

      {/* Overview */}
      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* 🔥 ANIMATED IMAGE GALLERY (UPDATED ONLY PART) */}
        <motion.div
          className="grid grid-cols-2 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >

          {[farmers, farmers1, butchary, digital].map((img, index) => (
            <motion.img
              key={index}
              src={img}
              alt={`gallery-${index}`}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="rounded-xl h-40 w-full object-cover shadow-md cursor-pointer"
            />
          ))}

        </motion.div>

        {/* Pitch Summary */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Overview
          </h3>

          <p className="text-gray-600 leading-relaxed mb-4">
            Fresh Meat Connect is a digital marketplace that solves the
            disconnection in Kenya’s meat value chain by linking farmers,
            slaughterhouses, and buyers through an integrated web and WhatsApp
            platform.
          </p>

          <p className="text-gray-600 leading-relaxed mb-5">
            We are a Kenyan student tech team focused on improving transparency,
            efficiency, and fair pricing in the meat industry — from farm to table.
          </p>

          <div className="space-y-3 text-gray-600">
            <p>✔ End-to-end meat value chain digitization</p>
            <p>✔ Farm-to-table traceability system</p>
            <p>✔ Fair pricing & elimination of middlemen exploitation</p>
            <p>✔ Integration of farmers, slaughterhouses & buyers</p>
          </div>

          <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Explore Platform
          </button>
        </div>
      </div>

      {/* Key Problem Highlight */}
      <div className="mt-16 bg-gray-50 p-8 rounded-2xl">
        <h3 className="text-xl font-bold text-gray-800 mb-4">
          Why This Matters
        </h3>

        <p className="text-gray-600 leading-relaxed">
          Kenya’s meat industry is fragmented, inefficient, and unsafe.
          Farmers are exploited by brokers, slaughterhouses lack modern standards,
          and consumers face high prices with no traceability. Fresh Meat Connect
          addresses these challenges through a fully digitized value chain system.
        </p>
      </div>

    </section>
  );
};

export default About;