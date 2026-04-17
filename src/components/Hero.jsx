import React from "react";
import { motion } from "framer-motion";

/* ================= ANIMATIONS ================= */
const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0 }
};

const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 }
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

/* ================= COMPONENT ================= */
const Hero = () => {
  return (
    <section
      id="home"
      className="bg-gradient-to-r from-blue-900 to-blue-700 text-white"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">

        {/* TEXT SECTION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >

          <motion.h1
            variants={fadeLeft}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-bold leading-tight"
          >
            Agri-Tech Solution for Kenya's Meat Value Chain
          </motion.h1>

          <motion.p
            variants={fadeLeft}
            transition={{ duration: 0.9 }}
            className="mt-6 text-lg text-gray-200"
          >
            Connecting farmers, slaughterhouses, and consumers through a smart,
            transparent, and efficient digital marketplace.
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 1 }}
            className="mt-6 flex gap-4"
          >

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200"
            >
              Get Started
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-700 transition"
            >
              Learn More
            </motion.button>

          </motion.div>

        </motion.div>

        {/* IMAGE SECTION */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeRight}
          transition={{ duration: 0.8 }}
        >

          <motion.img
            src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f"
            alt="Meat Supply Chain"
            className="rounded-lg shadow-lg"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          />

        </motion.div>

      </div>
    </section>
  );
};

export default Hero;