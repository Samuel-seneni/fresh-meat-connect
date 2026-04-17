import React from "react";

import problemImg from "../assets/process.PNG";
import farmerImg from "../assets/farmers1.PNG";
import butcherImg from "../assets/Butchary.PNG";
import digitalImg from "../assets/digital2.PNG";

const ProblemSolution = () => {
  return (
    <section id="solution" className="bg-white py-16 px-6 md:px-20">

      {/* HEADER */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-700">
          Problem & Solution
        </h2>
        <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
          Addressing Kenya’s fragmented meat value chain through transparency, traceability, and efficiency.
        </p>
      </div>

      {/* ===================== */}
      {/* PROBLEM */}
      {/* ===================== */}

      <div className="mb-20">

        <h3 className="text-2xl font-bold text-blue-700 mb-6">
          The Problem
        </h3>

        <div className="grid md:grid-cols-2 gap-8 items-center">

          {/* TEXT */}
          <div className="bg-gray-50 p-6 rounded-2xl shadow-sm hover:shadow-md transition">
            <h4 className="text-lg font-semibold text-blue-700 mb-3">
              Why Now?
            </h4>

            <p className="text-gray-600 text-sm leading-relaxed">
              Kenya’s meat industry is fragmented, unsafe, and inefficient.
              Farmers are exploited by brokers, slaughterhouses lack modern standards,
              and consumers face high prices with no traceability.
              Without intervention, the system continues losing billions in value.
            </p>
          </div>

          {/* IMAGE */}
          <img
            src={problemImg}
            alt="Problem in meat industry"
            className="rounded-2xl h-64 w-full object-cover shadow hover:scale-[1.03] transition duration-300"
          />
        </div>

        {/* PROBLEM POINTS */}
        <div className="grid md:grid-cols-2 gap-6 mt-10">

          <div className="bg-white border rounded-xl p-5 hover:shadow-md transition">
            <h4 className="font-semibold text-blue-700 mb-1">
              🚫 No Digital Delivery System
            </h4>
            <p className="text-sm text-gray-600">
              Lack of digitized delivery across the meat value chain.
            </p>
          </div>

          <div className="bg-white border rounded-xl p-5 hover:shadow-md transition">
            <h4 className="font-semibold text-blue-700 mb-1">
              🏭 Poor Hygiene Standards
            </h4>
            <p className="text-sm text-gray-600">
              Most slaughterhouses fail global compliance standards.
            </p>
          </div>

          <div className="bg-white border rounded-xl p-5 hover:shadow-md transition">
            <h4 className="font-semibold text-blue-700 mb-1">
              💰 Unfair Pricing
            </h4>
            <p className="text-sm text-gray-600">
              Farmers are exploited by middlemen.
            </p>
          </div>

          <div className="bg-white border rounded-xl p-5 hover:shadow-md transition">
            <h4 className="font-semibold text-blue-700 mb-1">
              ♻️ Untapped By-Products
            </h4>
            <p className="text-sm text-gray-600">
              Hides and skins remain underutilized.
            </p>
          </div>

        </div>
      </div>

      {/* ===================== */}
      {/* SOLUTION */}
      {/* ===================== */}

      <div>

        <h3 className="text-2xl font-bold text-blue-700 mb-10">
          The Solution
        </h3>

        {/* STEP 1 */}
        <div className="grid md:grid-cols-2 gap-10 items-center mb-12">

          <img
            src={farmerImg}
            alt="Farm digital tagging"
            className="rounded-2xl h-72 w-full object-cover shadow hover:scale-[1.03] transition"
          />

          <div className="bg-blue-50 p-6 rounded-2xl hover:shadow-md transition">
            <h4 className="text-lg font-bold text-blue-700 mb-2">
              1. Digital Tagging at Farm
            </h4>

            <p className="text-gray-700 text-sm leading-relaxed">
              Field officers assign QR/RFID tags to animals capturing farmer ID,
              location, health status, weight, and inspection data stored in a centralized database.
            </p>
          </div>
        </div>

        {/* STEP 2 */}
        <div className="grid md:grid-cols-2 gap-10 items-center mb-12">

          <div className="bg-blue-50 p-6 rounded-2xl hover:shadow-md transition order-2 md:order-1">
            <h4 className="text-lg font-bold text-blue-700 mb-2">
              2. Certified Slaughter & Processing
            </h4>

            <p className="text-gray-700 text-sm leading-relaxed">
              Only certified butcheries/slaughterhouses process livestock under strict hygiene standards
              while updating digital records at every stage.
            </p>
          </div>

          <img
            src={butcherImg}
            alt="Slaughterhouse processing"
            className="rounded-2xl h-72 w-full object-cover shadow hover:scale-[1.03] transition order-1 md:order-2"
          />
        </div>

        {/* STEP 3 */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          <img
            src={digitalImg}
            alt="Digital marketplace"
            className="rounded-2xl h-72 w-full object-cover shadow hover:scale-[1.03] transition"
          />

          <div className="bg-blue-50 p-6 rounded-2xl hover:shadow-md transition">
            <h4 className="text-lg font-bold text-blue-700 mb-2">
              3. Digital Market Access & Delivery
            </h4>

            <p className="text-gray-700 text-sm leading-relaxed">
              Buyers such as households, butcheries, hotels, and schools
              access meat through a transparent digital system with traceable delivery.
            </p>
          </div>
        </div>

      </div>

    </section>
  );
};

export default ProblemSolution;