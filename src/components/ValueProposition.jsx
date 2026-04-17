import React from "react";

import farmersImg from "../assets/farmers1.PNG";
import slaughterImg from "../assets/Butchary.PNG";
import consumerImg from "../assets/digital2.PNG";
import investorImg from "../assets/process.PNG";

const ValueProposition = () => {
  return (
    <section id="value" className="bg-gray-50 py-16 px-6 md:px-20">

      {/* HEADER */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-700">
          Value Proposition
        </h2>
        <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
          Delivering measurable value across Kenya’s meat value chain for all stakeholders.
        </p>
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-2 gap-8">

        {/* ================= FARMERS ================= */}
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden">

          <img
            src={farmersImg}
            alt="Farmers"
            className="h-48 w-full object-cover hover:scale-[1.03] transition duration-300"
          />

          <div className="p-6">
            <h3 className="text-xl font-bold text-blue-700 mb-3">
              For Farmers
            </h3>

            <ul className="text-sm text-gray-600 space-y-2">
              <li>✔ Real-time price transparency eliminates broker exploitation</li>
              <li>✔ Digital sales history builds credit profiles for loans</li>
              <li>✔ Direct market access ensures better livestock pricing</li>
            </ul>
          </div>
        </div>

        {/* ================= SLAUGHTERHOUSES ================= */}
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden">

          <img
            src={slaughterImg}
            alt="Slaughterhouses"
            className="h-48 w-full object-cover hover:scale-[1.03] transition duration-300"
          />

          <div className="p-6">
            <h3 className="text-xl font-bold text-blue-700 mb-3">
              For Slaughterhouses
            </h3>

            <ul className="text-sm text-gray-600 space-y-2">
              <li>✔ AI-powered demand forecasting optimizes inventory</li>
              <li>✔ Automated compliance tracking protects reputation</li>
              <li>✔ Direct buyer connections reduce middleman losses by up to 30%</li>
            </ul>
          </div>
        </div>

        {/* ================= CONSUMERS ================= */}
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden">

          <img
            src={consumerImg}
            alt="Consumers"
            className="h-48 w-full object-cover hover:scale-[1.03] transition duration-300"
          />

          <div className="p-6">
            <h3 className="text-xl font-bold text-blue-700 mb-3">
              For Consumers
            </h3>

            <ul className="text-sm text-gray-600 space-y-2">
              <li>✔ Full traceability ensures food safety from farm to plate</li>
              <li>✔ Fair, transparent pricing with no hidden markups</li>
              <li>✔ Convenient delivery brings quality meat to your doorstep</li>
            </ul>
          </div>
        </div>

        {/* ================= INVESTORS ================= */}
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden">

          <img
            src={investorImg}
            alt="Investors"
            className="h-48 w-full object-cover hover:scale-[1.03] transition duration-300"
          />

          <div className="p-6">
            <h3 className="text-xl font-bold text-blue-700 mb-3">
              For Investors / Stakeholders
            </h3>

            <ul className="text-sm text-gray-600 space-y-2">
              <li>✔ Early equity ownership in a high-growth agri-tech platform</li>
              <li>✔ Lean SaaS model ensures scalable recurring revenue</li>
              <li>✔ Each new user increases revenue without proportional cost increase</li>
              <li>✔ Strong margin expansion and accelerated returns over time</li>
            </ul>
          </div>
        </div>

      </div>

    </section>
  );
};

export default ValueProposition;