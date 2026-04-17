import React from "react";

import marketImg from "../assets/digital2.PNG";
import customerImg from "../assets/farmers1.PNG";
import growthImg from "../assets/Butchary.PNG";
import financeImg from "../assets/process.PNG";

const BusinessModel = () => {
  return (
    <section id="business" className="bg-white py-16 px-6 md:px-20">

      {/* HEADER */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-700">
          Market & Business Model
        </h2>

        <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
          A scalable subscription-based agri-tech marketplace transforming Kenya’s meat value chain.
        </p>
      </div>

      {/* ================= GRID ================= */}
      <div className="grid md:grid-cols-2 gap-8">

        {/* ================= MARKET POSITION ================= */}
        <div className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
          <img
            src={marketImg}
            alt="Market Position"
            className="h-52 w-full object-cover hover:scale-[1.03] transition"
          />

          <div className="p-6">
            <h3 className="text-xl font-bold text-blue-700 mb-3">
              Market Positioning
            </h3>

            <ul className="text-sm text-gray-600 space-y-2">
              <li>✔ First digitized end-to-end meat platform in Kenya</li>
              <li>✔ Built-in M-Pesa integration for seamless payments</li>
              <li>✔ By-product monetization through hides & skins markets</li>
              <li>✔ Strong demand in Nairobi, Mombasa & Nakuru</li>
            </ul>
          </div>
        </div>

        {/* ================= REVENUE STREAMS ================= */}
        <div className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
          <img
            src={financeImg}
            alt="Revenue Streams"
            className="h-52 w-full object-cover hover:scale-[1.03] transition"
          />

          <div className="p-6">
            <h3 className="text-xl font-bold text-blue-700 mb-3">
              Revenue Streams
            </h3>

            <ul className="text-sm text-gray-600 space-y-2">
              <li>✔ Monthly farmer subscriptions</li>
              <li>✔ Slaughterhouse SaaS subscriptions</li>
              <li>✔ Commission on meat transactions</li>
              <li>✔ Fintech transaction fees</li>
              <li>✔ By-product commercialization</li>
            </ul>
          </div>
        </div>

        {/* ================= TARGET CUSTOMERS ================= */}
        <div className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
          <img
            src={customerImg}
            alt="Target Customers"
            className="h-52 w-full object-cover hover:scale-[1.03] transition"
          />

          <div className="p-6">
            <h3 className="text-xl font-bold text-blue-700 mb-3">
              Target Customers
            </h3>

            <ul className="text-sm text-gray-600 space-y-2">
              <li>✔ Farmers (B2B)</li>
              <li>✔ Slaughterhouses (B2B)</li>
              <li>✔ Butcheries & Retailers</li>
              <li>✔ Hotels & Schools</li>
              <li>✔ Consumers (B2C)</li>
            </ul>
          </div>
        </div>

        {/* ================= GROWTH MODEL ================= */}
        <div className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
          <img
            src={growthImg}
            alt="Growth Model"
            className="h-52 w-full object-cover hover:scale-[1.03] transition"
          />

          <div className="p-6">
            <h3 className="text-xl font-bold text-blue-700 mb-3">
              Growth & Scalability
            </h3>

            <ul className="text-sm text-gray-600 space-y-2">
              <li>✔ Lean operational model</li>
              <li>✔ Each new user increases recurring revenue</li>
              <li>✔ Costs grow slower than revenue</li>
              <li>✔ Easy county-by-county expansion model</li>
              <li>✔ Regional growth potential across East Africa</li>
            </ul>
          </div>
        </div>

      </div>

      {/* SUBSCRIPTION TABLE */}
      <div className="mt-16 bg-blue-50 rounded-2xl p-8 shadow-sm overflow-x-auto">

        <h3 className="text-2xl font-bold text-blue-700 mb-6 text-center">
          Subscription Pricing Model
        </h3>

        <table className="w-full text-left min-w-[500px]">
          <thead>
            <tr className="border-b border-blue-200">
              <th className="py-3 text-blue-700">Customer</th>
              <th className="py-3 text-blue-700">Monthly Fee</th>
              <th className="py-3 text-blue-700">Annual Fee</th>
            </tr>
          </thead>

          <tbody className="text-gray-700 text-sm">

            <tr className="border-b">
              <td className="py-3">Farmers</td>
              <td>KES 1,000</td>
              <td>KES 10,000</td>
            </tr>

            <tr className="border-b">
              <td className="py-3">Slaughterhouses</td>
              <td>KES 5,000</td>
              <td>KES 60,000</td>
            </tr>

            <tr>
              <td className="py-3">Consumers</td>
              <td>Free</td>
              <td>Free</td>
            </tr>

          </tbody>
        </table>

      </div>

    </section>
  );
};

export default BusinessModel;