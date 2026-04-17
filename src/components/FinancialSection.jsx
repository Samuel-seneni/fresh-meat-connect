import React from "react";

import financeImg from "../assets/process.PNG";

const FinancialSection = () => {
  return (
    <section id="financial" className="bg-gray-50 py-16 px-6 md:px-20">

      {/* HEADER */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-700">
          Financial Projections
        </h2>

        <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
          Strong recurring revenue, rapid profitability, and scalable long-term returns.
        </p>
      </div>

      {/* ================= OVERVIEW ================= */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-16">

        <img
          src={financeImg}
          alt="Financial Growth"
          className="rounded-2xl h-80 w-full object-cover shadow hover:scale-[1.03] transition"
        />

        <div className="space-y-5">

          <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-bold text-blue-700 mb-2">
              Startup Capital Required
            </h3>
            <p className="text-gray-700 text-sm">
              Estimated startup capital: <strong>KES 2,000,000</strong>
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-bold text-blue-700 mb-2">
              Break-even Advantage
            </h3>
            <p className="text-gray-700 text-sm">
              The platform is projected to achieve profitability in Year 1 through
              recurring subscriptions and lean operations.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-bold text-blue-700 mb-2">
              Investor Opportunity
            </h3>
            <p className="text-gray-700 text-sm">
              Seeking <strong>KES 10 Million</strong> seed funding for
              <strong> 15% equity</strong>.
            </p>
          </div>

        </div>
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-white rounded-2xl shadow-sm p-8 overflow-x-auto">

        <h3 className="text-2xl font-bold text-blue-700 text-center mb-8">
          5-Year Forecast (KES)
        </h3>

        <table className="w-full min-w-[700px] text-left">

          <thead>
            <tr className="border-b">
              <th className="py-3 text-blue-700">Year</th>
              <th className="py-3 text-blue-700">Revenue</th>
              <th className="py-3 text-blue-700">Costs</th>
              <th className="py-3 text-blue-700">Net Profit</th>
            </tr>
          </thead>

          <tbody className="text-sm text-gray-700">

            <tr className="border-b">
              <td className="py-3">Year 1</td>
              <td>9.0 M</td>
              <td>6.0 M</td>
              <td className="font-semibold text-green-600">3.0 M</td>
            </tr>

            <tr className="border-b">
              <td className="py-3">Year 2</td>
              <td>27.0 M</td>
              <td>11.0 M</td>
              <td className="font-semibold text-green-600">16.0 M</td>
            </tr>

            <tr className="border-b">
              <td className="py-3">Year 3</td>
              <td>54.0 M</td>
              <td>18.0 M</td>
              <td className="font-semibold text-green-600">36.0 M</td>
            </tr>

            <tr className="border-b">
              <td className="py-3">Year 4</td>
              <td>102.0 M</td>
              <td>26.0 M</td>
              <td className="font-semibold text-green-600">76.0 M</td>
            </tr>

            <tr>
              <td className="py-3">Year 5</td>
              <td>168.0 M</td>
              <td>35.0 M</td>
              <td className="font-semibold text-green-600">133.0 M</td>
            </tr>

          </tbody>
        </table>

      </div>

      {/* ================= KEY METRICS ================= */}
      <div className="grid md:grid-cols-4 gap-6 mt-16">

        <div className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition">
          <h4 className="text-3xl font-bold text-blue-700">KES 168M</h4>
          <p className="text-sm text-gray-600 mt-2">Year 5 Revenue</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition">
          <h4 className="text-3xl font-bold text-blue-700">KES 133M</h4>
          <p className="text-sm text-gray-600 mt-2">Year 5 Profit</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition">
          <h4 className="text-3xl font-bold text-blue-700">15%</h4>
          <p className="text-sm text-gray-600 mt-2">Equity Offered</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition">
          <h4 className="text-3xl font-bold text-blue-700">Year 1</h4>
          <p className="text-sm text-gray-600 mt-2">Projected Profitability</p>
        </div>

      </div>

    </section>
  );
};

export default FinancialSection;